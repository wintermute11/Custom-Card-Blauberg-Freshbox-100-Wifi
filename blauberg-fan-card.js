console.log('Blauberg Fan Card loading...');

class BlaubergFanCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  setConfig(config) {
    this.config = config;
  }

  set hass(hass) {
    this.hass = hass;
    this.render();
  }

  render() {
    if (!this.hass || !this.config) return;

    const entity = this.hass.states[this.config.entity];
    if (!entity) {
      this.shadowRoot.innerHTML = `<p>Entity not found: ${this.config.entity}</p>`;
      return;
    }

    const presetMode = entity.attributes.preset_mode || 'aus';
    const modes = ['aus', '1', '2', '3', '4'];

    const style = document.createElement('style');
    style.textContent = `
      :host {
        --primary-color: rgb(3, 155, 229);
        --primary-light: rgba(3, 155, 229, 0.1);
      }

      .card {
        background: white;
        border-radius: 12px;
        padding: 16px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }

      .header {
        display: flex;
        align-items: center;
        margin-bottom: 16px;
      }

      .icon {
        width: 40px;
        height: 40px;
        background: var(--primary-light);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 12px;
      }

      .icon svg {
        width: 24px;
        height: 24px;
        fill: var(--primary-color);
      }

      .info h2 {
        margin: 0;
        font-size: 16px;
        font-weight: 500;
      }

      .info p {
        margin: 4px 0 0 0;
        font-size: 12px;
        color: #666;
      }

      .buttons {
        display: flex;
        gap: 0;
        background: var(--primary-light);
        border-radius: 12px;
        padding: 4px;
        margin-bottom: 16px;
      }

      button {
        flex: 1;
        padding: 12px;
        border: none;
        background: transparent;
        cursor: pointer;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        color: #333;
        transition: all 0.2s;
      }

      button.active {
        background: var(--primary-color);
        color: white;
      }

      button:hover {
        background: var(--primary-light);
      }

      button.active:hover {
        background: var(--primary-color);
      }

      .mode {
        padding: 12px;
        background: #f5f5f5;
        border-radius: 8px;
        text-align: center;
        font-size: 14px;
      }
    `;

    const buttonsHTML = modes.map(mode => `
      <button class="${presetMode === mode ? 'active' : ''}" data-mode="${mode}">
        ${mode.toUpperCase()}
      </button>
    `).join('');

    const html = document.createElement('div');
    html.className = 'card';
    html.innerHTML = `
      <div class="header">
        <div class="icon">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <div class="info">
          <h2>Blauberg Lüftung</h2>
          <p>${entity.state === 'on' ? 'An' : 'Aus'} • ${entity.attributes.percentage || 0}%</p>
        </div>
      </div>

      <div class="buttons">
        ${buttonsHTML}
      </div>

      <div class="mode">
        Modus: <strong>${presetMode.toUpperCase()}</strong>
      </div>
    `;

    this.shadowRoot.innerHTML = '';
    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(html);

    // Add event listeners
    const buttons = this.shadowRoot.querySelectorAll('button');
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const mode = button.dataset.mode;
        this.hass.callService('fan', 'set_preset_mode', {
          entity_id: this.config.entity,
          preset_mode: mode
        });
      });
    });
  }

  getCardSize() {
    return 3;
  }
}

console.log('Registering blauberg-fan-card...');
customElements.define('blauberg-fan-card', BlaubergFanCard);
console.log('blauberg-fan-card registered successfully');
