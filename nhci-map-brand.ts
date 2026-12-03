const style = `
  :host {
    --nhci-brand-ink: #0b4332;
    --nhci-brand-halo: #fff;
    position: absolute;
    z-index: 1000;
    inset-block-end: 0;
    inset-inline: 0;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
    container-type: inline-size;
    font-family: "NHCI Brand", system-ui, sans-serif;
    font-size: 11px;
    line-height: 1.4;
    pointer-events: none;
  }
  :host([theme="dark"]) {
    --nhci-brand-ink: #fff;
    --nhci-brand-halo: rgb(0 0 0 / 60%);
  }
  :host(:lang(ar)) .en,
  :host(:not(:lang(ar))) .ar,
  :host(:not([esri])) details {
    display: none;
  }
  .mark {
    display: flex;
    flex: none;
    align-items: center;
    gap: 11px;
    margin-block-end: 9px;
    margin-inline-start: 8px;
    color: var(--nhci-brand-ink);
    font-weight: 700;
    white-space: nowrap;
    -webkit-text-stroke: 3px var(--nhci-brand-halo);
    paint-order: stroke fill;
    text-shadow: 0 0 3px var(--nhci-brand-halo);
  }
  .mark svg {
    display: block;
    width: 75px;
    height: 36px;
    fill: currentColor;
    filter: drop-shadow(0 0 0.6px var(--nhci-brand-halo)) drop-shadow(0 0 0.6px var(--nhci-brand-halo)) drop-shadow(0 0 0.6px var(--nhci-brand-halo)) drop-shadow(0 0 0.6px var(--nhci-brand-halo)) drop-shadow(0 0 2px var(--nhci-brand-halo));
  }
  details {
    position: relative;
    min-width: 0;
    max-width: min(70%, 520px);
    color: #323232;
    pointer-events: auto;
  }
  summary {
    display: flex;
    align-items: center;
    list-style: none;
    background: rgb(255 255 255 / 65%);
    cursor: pointer;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary svg {
    flex: none;
    width: 14px;
    height: 14px;
    padding: 1px;
    fill: currentColor;
  }
  .sources {
    display: none;
    min-width: 0;
    padding-inline: 4px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .sources:not(:empty) {
    display: block;
  }
  details[open] .sources {
    white-space: normal;
  }
  .label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .panel {
    position: absolute;
    inset-block-end: 100%;
    inset-inline-end: 0;
    margin-block-end: 2px;
    padding: 4px 6px;
    background: rgb(255 255 255 / 65%);
    white-space: nowrap;
  }
  a {
    color: inherit;
  }
  @container (max-width: 480px) {
    .mark {
      gap: 7px;
      margin-inline-start: 6px;
      font-size: 10px;
    }
    .mark svg {
      width: 55px;
      height: 26px;
    }
  }
`;

const logo = `<svg viewBox="34 28 421 202" role="img" aria-label="NHC Innovation"><path d="M263.06,176.25v-27.51h3.4v27.51h-3.4Z"/><path d="M273.57,176.25v-20.06h3.24v3.56c1.5-2.51,4.08-4.12,6.95-4.12,3.88,0,7.04,2.22,7.04,7v13.63h-3.24v-12.78c0-3.15-1.98-4.89-4.89-4.89-3.07,0-5.86,2.83-5.86,6.71v10.96h-3.24Z"/><path d="M297.43,176.25v-20.06h3.24v3.56c1.5-2.51,4.08-4.12,6.95-4.12,3.88,0,7.04,2.22,7.04,7v13.63h-3.24v-12.78c0-3.15-1.98-4.89-4.89-4.89-3.07,0-5.86,2.83-5.86,6.71v10.96h-3.24Z"/><path d="M319.71,166.22c0-6.83,5.01-10.59,10.47-10.59s10.51,3.76,10.51,10.59-5.01,10.59-10.51,10.59-10.47-3.76-10.47-10.59ZM337.42,166.22c0-4.53-3.19-7.64-7.24-7.64s-7.2,3.11-7.2,7.64,3.19,7.64,7.2,7.64,7.24-3.11,7.24-7.64Z"/><path d="M350.69,176.25l-8.05-20.06h3.48l6.19,16.17,6.19-16.17h3.48l-8.05,20.06h-3.23Z"/><path d="M364.39,170.67c0-3.92,3.19-5.9,6.83-6.47l6.79-1.09v-.93c0-2.63-1.74-3.96-4.73-3.96-3.15,0-4.77,1.58-4.77,3.28,0,.16,0,.24.08.57l-2.79.93c-.2-.44-.32-1.05-.32-1.58,0-3.11,3.15-5.78,7.8-5.78,5.14,0,7.97,2.43,7.97,6.63v8.98c0,2.3.28,3.48,1.25,5.01h-3.28c-.53-.61-1.17-1.9-1.17-3.96-1.09,2.71-4,4.53-6.95,4.53-4.08,0-6.71-2.55-6.71-6.15ZM378.02,166.42v-.81l-6.15,1.01c-2.71.44-4.25,1.86-4.25,3.92s1.58,3.44,4,3.44c4.04,0,6.39-3.68,6.39-7.56Z"/><path d="M388.73,171.11v-12.37h-3.4v-2.55h3.4v-5.42h3.28v5.42h4.77v2.55h-4.77v12.13c0,2.1.93,3.07,2.75,3.07.57,0,1.17-.12,1.58-.24l.28,2.71c-.69.24-1.54.4-2.59.4-2.87,0-5.3-1.58-5.3-5.7Z"/><path d="M401.59,152.67v-3.92h3.88v3.92h-3.88ZM401.92,176.25v-20.06h3.24v20.06h-3.24Z"/><path d="M410.29,166.22c0-6.83,5.01-10.59,10.47-10.59s10.51,3.76,10.51,10.59-5.01,10.59-10.51,10.59-10.47-3.76-10.47-10.59ZM428,166.22c0-4.53-3.19-7.64-7.24-7.64s-7.2,3.11-7.2,7.64,3.19,7.64,7.2,7.64,7.24-3.11,7.24-7.64Z"/><path d="M436.61,176.25v-20.06h3.23v3.56c1.5-2.51,4.08-4.12,6.95-4.12,3.88,0,7.04,2.22,7.04,7v13.63h-3.23v-12.78c0-3.15-1.98-4.89-4.89-4.89-3.07,0-5.86,2.83-5.86,6.71v10.96h-3.23Z"/><path d="M343.79,113.17L343.79,135.34L333.28,135.34L333.28,81.74L343.79,81.74L343.79,103.83L376.36,103.83L376.36,81.74L386.87,81.74L386.87,135.34L376.33,135.34L376.33,113.17L343.79,113.17Z"/><path d="M305.79,81.74v34.94l-33.61-31.36c-2.47-2.3-5.74-3.58-9.11-3.58h-7.4l7.4,6.7v46.89h10.51v-34.21l37.11,34.21h5.61v-53.59h-10.51Z"/><path d="M449.3,120.8c-4.41,3.41-10.31,5.51-17.38,5.53-12.13.03-19.93-7.36-19.93-17.86s7.8-17.83,19.99-17.83c6.8,0,12.91,2.01,17.3,5.51l5.1-8.28c-5.91-4.4-13.68-6.93-22.68-6.93-18.31,0-30.41,11.35-30.41,27.53s12.15,27.68,30.47,27.68c9.73,0,16.48-2.26,22.69-7.02l-5.13-8.33Z"/><path d="M192.48,63.36c8.59,2.3,17.41-2.79,19.72-11.38-8.59-2.3-17.42,2.79-19.72,11.38"/><path d="M95.13,55.12c4.84-7.46,2.72-17.43-4.73-22.27-4.84,7.46-2.72,17.43,4.73,22.27"/><path d="M172.09,112.37c4.51-13.88,18.92-21.97,33.12-18.58h0c-5.01,4.39-8.74,10.05-10.8,16.38l-6.02,18.52c-4.62,14.21-19.43,22.42-33.93,18.82,4.88-2.73,8.56-7.2,10.28-12.53l7.34-22.61Z"/><path d="M222.47,186.2l-14.93-25.85c-5.39-9.34-16.95-13.11-26.82-8.76,4.62,2.4,6.88,4.34,9.69,9.21l11.47,19.88c4.16,7.21,13.37,9.68,20.58,5.52"/><path d="M214.73,158.5c.46,8.88,8.04,15.7,16.92,15.23-.46-8.88-8.04-15.7-16.92-15.23"/><path d="M196.86,128.43c15.16,1.3,28.5-9.95,29.8-25.11-15.16-1.3-28.5,9.95-29.8,25.11"/><path d="M189.11,142.17h0c4.29.32,8.49,1.38,12.43,3.13l18.89,8.41c6.06,2.7,13.15-.03,15.84-6.08l-24.88-11.08c-7.83-3.49-17.03-1.16-22.27,5.63"/><path d="M135.44,89.66c-11.81-8.58-15.05-24.78-7.44-37.24,2.63,6.12,6.86,11.42,12.24,15.33l15.75,11.44c12.09,8.78,15.32,25.41,7.41,38.08-1.09-5.49-4.21-10.37-8.73-13.65l-19.23-13.97Z"/><path d="M221.23,64.56l-29.2,6.21c-10.55,2.24-17.71,12.07-16.62,22.8,3.71-3.66,6.25-5.2,11.76-6.37l22.46-4.77c8.14-1.73,13.33-9.73,11.6-17.87"/><path d="M158.37,71.06c5.92-14.02-.65-30.18-14.67-36.1-5.92,14.02.65,30.18,14.67,36.1"/><path d="M169.04,82.68h0c1.63-3.98,3.93-7.65,6.81-10.85l13.83-15.36c4.44-4.93,4.04-12.51-.89-16.95l-18.23,20.24c-5.74,6.37-6.37,15.84-1.53,22.92"/><path d="M102.52,117.5c-11.81,8.58-28.22,6.65-37.72-4.43,6.63-.61,12.98-2.99,18.36-6.91l15.75-11.44c12.09-8.78,28.9-6.72,38.51,4.72-5.56-.66-11.16.8-15.68,4.09l-19.23,13.98Z"/><path d="M105.15,28.15l-3.12,29.69c-1.13,10.72,6.01,20.58,16.55,22.85-2.33-4.66-3.01-7.56-2.43-13.15l2.4-22.83c.87-8.27-5.13-15.69-13.41-16.56"/><path d="M91.91,89.95c-11.5-9.96-28.9-8.71-38.86,2.8,11.5,9.96,28.9,8.71,38.86-2.8"/><path d="M106.26,83.39h0c-3.28-2.78-6.06-6.11-8.21-9.83l-10.34-17.9c-3.31-5.74-10.65-7.71-16.39-4.39l13.62,23.59c4.29,7.43,13.1,10.95,21.32,8.54"/><path d="M118.82,157.41c4.51,13.88-2.4,28.9-15.87,34.5,1.47-6.49,1.17-13.27-.89-19.6l-6.02-18.52c-4.62-14.21,2.54-29.56,16.39-35.17-2.35,5.08-2.69,10.86-.96,16.18l7.35,22.6Z"/><path d="M34.66,127.3l27.27,12.14c9.85,4.39,21.43.64,26.85-8.68-5.15.78-8.11.53-13.26-1.76l-20.97-9.34c-7.6-3.39-16.51.03-19.89,7.63"/><path d="M57.21,145.16c-5.59-6.91-15.73-7.97-22.64-2.38,5.59,6.91,15.73,7.97,22.64,2.38"/><path d="M89.34,158.99c-13.03,7.86-17.21,24.8-9.35,37.83,13.03-7.86,17.21-24.8,9.35-37.83"/><path d="M87.54,143.31h0c-3.66,2.26-7.68,3.88-11.89,4.77l-20.22,4.3c-6.48,1.38-10.62,7.75-9.24,14.23l26.64-5.66c8.39-1.78,14.46-9.07,14.71-17.64"/><path d="M161.82,154.24c14.59,0,26.74,11.21,27.91,25.75-5.72-3.41-12.26-5.21-18.92-5.21h-19.47c-14.94,0-27.33-11.55-28.38-26.46,4.1,3.8,9.49,5.91,15.09,5.91h23.77Z"/><path d="M107.17,224.98l19.98-22.19c7.22-8.01,7.24-20.18.04-28.21-.85,5.14-2,7.88-5.77,12.07l-15.36,17.06c-5.57,6.18-5.07,15.71,1.11,21.28"/><path d="M131.13,209.05c-8.3,3.19-12.45,12.5-9.26,20.8,8.3-3.19,12.44-12.5,9.26-20.8"/><path d="M154.2,182.77c3.45,14.82,18.27,24.03,33.09,20.58-3.45-14.82-18.27-24.03-33.09-20.58"/><path d="M138.74,179.64h0c1.02,4.18,1.32,8.5.87,12.78l-2.16,20.56c-.69,6.59,4.09,12.5,10.68,13.19l2.85-27.09c.9-8.53-4.16-16.56-12.23-19.44"/></svg>`;

const info = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>`;

const fonts: [string, string][] = [
  ["700", "d09GMgABAAAAAA+cAA4AAAAAI0wAAA9HAAMAxAAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbkl4cgk4GYACBHBEICqRknEgBNgIkA4FkC3QABCAFhDYHIBvHHaOilpNWFab46wR6wD7VHdFmuxkF0aAxijblTXt1u3tZxjzjih9+cH5r4JdG/Y3IRaJmTMvFCElm/f+f/rd9zq1Jfi95taT+vKm92ipneZZHIiQKY5CgRqPI8Py5//MU/7JXbX41GbW1Ww0K4Idgnv/vELv/z0wqSIBzAhjMiUBr1IT6Aq3oki5R17w/3XgT5H76HtTcJ/EIUhEZFmi3cN1ULUBVphq0zS8p0idtbSFj6RUROcQ6HwBhYAH8NyAAVUP//9dSOzc/6DotOwyqVkhCIauq6ydv8e07E+BZKPCEcKG0KRAYEVWJ7IgkkO/xQMKwcBWu2gJZWWmrToYm1ZZ7gfvRlS6IL2s2ZNXqhCVaem6/e6pBgCEAADA2ZBKZVkYIsMA1gR7u4xAYIMQ2KZJHxwoDEFzHvT4guM3FR4Dg0ZuEgMBRDvITIACEMYvt8B+HJU1YUNRURoVgDraSTpJe3F9P/kcKNIskYGFEZpH4MM4YY+MnoUd6sqZj5tdl84xx1bxtvjLumT+pqgu7nlmK8dyKrNXxAVp/UIDBum96v8TrjuOgPtZbRsxBXlzj5VvjP0y+Z8mQLSt97POifdr45DUsdbWWhyJbBmqL8sqfUTKNWy61t55Hxj3n8WJ9pcoFw+Svn7NYbeJmHrs4ycI9gkhOF7mhEs6uphEvBYnQZUp2arDIWlaNVFoJbVuqBh0m3oiVg5EjgZMkKRJ9BIiQXqgic9B5s0m5yXmZ6dq2mdSd3XEie6R+F3t010mA5mFVXVZfZpxRC9SzaGTVDLSyaGfQycqoBxqBpu8AFzTI3cEyqjLXYGhoAXTMFQH/8hULDpnAMLUnLVBqNgAoYMYMoAAQYeGg4jDbUVZxIOHUZM1zhIgQI0GKNZWhjwARYiRIVYbAw5ILJJRIBgicGCg18xpUhj4CRIiRIEVW46gmiBwrgFKaG0NVJ7suFn0ECBEhRoIUa8iOxwiQAbTp6Hex2aVaUEtqVRXvLhnBJM2wHC5PRUNbTyTFhknSME1TDEOyrCEOwNUFT7cqOmnoWlt39XQW6UZ6aA9hiSmC2lMFAFJhTCbUxJs1aRy+MNMAl8PQAAsAZgCjRgzxAMOopkgA1QKuJRJor/qRYcj7nKmOcVvGAPuPKr/wGD/3FLMCAMhbyLeHsNhm9ovLt9Bnv1i0CyjZZ6rsC47s7gFPZ2Szsgut+VkAvgRPPNR2FLCgaeSJF2xhyVToVQEIRXYkNsE3qYSPiFpiiBABSUkLt8qjOS2DNLGBKfCsxezDhDGWPbLDpBEZ5ROWPTAJWyGDGUVgnGxEZ7cMOXClyhBJxMQsi6ZaS1Kc2TpHx8YnIi5v/kWWyqqsysZmFdw9j8aA7y+s64Oh/79SBGafJRcD6FedXrBYlIrxyBGb5rWtLlcUmD/2mhcg6UrSDX2TVyGAwEkVmYvKTUiXXSCXdPvPwPBODbDT1WStKhY4EVjmXzF87I3YBYtWFJRzPuB6F5oDBvLHokdK4SLgwXagJ8NkF2bMmksn0+alwnd62Uf6Hgr4W1sA7N9623RhoBDAu1YILSUJwB9gPO724w7fb/wNyXjg6yS4yuqZiC+QfvF1gM8FMEAApiBU6NIXa8UYMXIlA0f4BI2Ky8i5cgO3Qd0QbUjycEkfNbhAgvBd9fjt/1e/6oXPf/azRiUUmxUZqygPYVADPNOuNlc/wHwHYsFU0tFkcrG9wKDIFDjFThWvFsW16COFU/z2Sy/GoGEP7ebLrKJm4W0cYawKq2prGJY+v341y2qPNp/znBozlaqWsd6818SrNdrAc+pJ5tSYA8YqNWih3XSJVVS3rIHtntwqnuvPCOMZToyhGwT+j81ibbkuX/M9K9NCm8QH9zrQrOyCVTw6/9Y9mr7Vr4l6fCdNS8xywnDuz9QFTRuI9STJMStpWgCtF3wJ+jlRi28lFPV9Ur+AKkA9Oh8tJBAFuMZBtOkoY594/Ji2sTtwJapkCtSV2/hLDD/FLPyNQljsUZ/8IBSVo+fU+bhZ/9/snfOlyQcNl11tM14ElAGiIGmyMR/XLXJ9M5UANsEjXnjcTBJw0dLw2DdnrtJxYaMD9PjRejnJ25OnRkqYef7OIL0/enKyPPlu0LKRmNWKH1Qak0GEYTzzBjlW6NbqAGZdmhyZPeW0+X+h2jMW040XoF8nb6ogApW0SCqPS5aKWE1FUKIXIcpOhpD5ke0PtFzf9vBxYoG9H2T8rQaqDLN7NNUJ69oxj3Kpgo/j6qqmNlrJ2p4VCtSTNlj2OC8qJb4++mHzwxNHkOhJGnlWMz5aKl6f+ZbqaO2CRl9dAH6wWiKNjbBpml+ZeKNVicKnqpwPiadTxLsh+HZeD3zLtXpy0Gkr1f6mpLfY/PJIO/0o0GM25KvFDhdWMjy+hCGk1STIlDx5c3DF4mGefUt1KSXQnkclmuQJceJKQHTydsfNyKwBZkE2Qh5Hvs075lHB5Vyi+xvh42QrfDF9hcNMYVHHoiE3i14DZ+7RmtqzkYARdTl1Ey05Xh1lxPUou8nupXf17Wenh4FmXdAHqm7RFPTh21/l6b4cBZuvzp1NO6Idy32Ufw2vbdTeaS8i+j4BjA/UOoQECUh9I9snQXcctRIAfsyCGFTBiHsz7c2RaspNND0I+nbDU3fRPsfSo/pwjhgokrx09NWULLpPM/OtkNBvTWoHCtRxM4tAyobe1ljZv3OQHA/l/OEUDzp/WOJhjRPjYfs0jHFY5bf3vPUjB91X1d/1Rhs517cjjwrOI9xZmAn8DKu74XEJqKq3pbwkOPcBCP52gHCx8T9/ni5BjkyC0ndcxcefVsIxp/luwTYuz9Q/gDUu5kfG8qNWISEk4J5zRj1Aw9KLE7buqyZb6ZV4LoVI4VGJDA9Z55MoCXi4AoM+G17jzDWd26iZioehuEtJouoevllu4Ye2suDoYtKYNzy7+Jw4L17YeqL6SYCAxZdTuuazp1qZpyA5aCJTKuOzpRImUopeCTV1TN2UN1VccK+xDZmenX3rcBcwYVMHV50x3+/v1k/ZDIGUW9V+Ra7RW97VhRDp5wo9Qol/eGn+mYPVq6JxhSCNgrgcFwN+WxRcXf6NJDgb9tnKuIvNdmZ8J4e1M6FnUKAdnngz8+OzXXC+6WHbg6YHbQNTESHLQ6ruMGiDDSX8ypbViSZvWWcCydNnCiNkyXBsbT4U3luJL25efvYsItKunTZPRCG7+4fUwiR4bvEeVm4z/RYHzN2le+c2Po8Wuig+cMIiJBlz+p7pYppsKLy0mcuubd2Xyqs00xupE4E62PD6Vja9v+OFMLLi9TCRQIO1prJqwTBKbi7ohEUO9xPJ0/agyMp6DD1tkfIodozNSRTtwsWF23wCAS8mg/Nh71yw/hsI6u2pSRpU8yC4SHDv9A/TaozDUU+sTvfWkTk6DijJr32fV8st8iyML+26CTYD2HwJcVd10l7fV/b30+POZ26Ou/O19HwVBQzC0K++0plU1Xtv+rMLLvwCBN+2WrMlMWa3pceNHDvppJrQyuWjrwmdg+F3iVSDJAicPwfNhcVtfS3eDavTLH/7q/nOXRMgL1GNEcNFZ189Nbo5qxUyHa6pGYcyYaoQJxqrZHLkJForqwu1bRWeiN1R9Piwafn5HDj3QXt8JeIciztG5aZrjN/CW49njxN7ZOVdV8D1qus29YibcHSsBN7ReY9iUAqug2l1569V80O9n0T1+VVuq+GGq1PZ1OI5hxvLl545OQdOPBgbv/aCvfOvXdHIOhCBxwlsPbtUjA2mRt2OzMw7Xj8pW/iouw8Huv64evv5l3VBlm7T4M4GtJGuvpgAOHGxlHQew7F3Vcyj9MQgTNcam9+0dGwKyRgZt2j8btWkG7olQokiVXwMOjToXF9FCjlwTG0OZyfym93gjl82O8SGLej3cqg8epbCNT/vleECFkhwLJULKDHomiHSAuGsIycW75bT0dizJaLMfzKLZMbGrGqvT3n+6xlL0kZkt0A43SVpnRD4m3sjX5/WAFnfYnPtExrr2ZXvSXVHCN2y/4VXdql6dJCTL4pYzj0i6OQ0K2H/p8NJ9YASWB+0j53hKDukMDINdmB2vy3Xt4uUCPuwTqrvP6+cg+b3dbY/pzxy5AhZBOqr4O7mokbIU8rkOfNq89OcbuJlVxPh4m28fcjGXkza+O1N/P4hQuOjPaIuggI4XFrNhTnEE+dD7HBZ9IzM5MXYUDlxJTUDCCR47Fb8kWp/M2QfOlYOlQNzf+HWRVJDHBTYdgXF7RnFCBEGgChGhsTNrr3o8JUZASEdpXOnTUTcZ7vQ53PGic4CiDA+0IfDZkFBwbo9cNEfVQ0ebhCdFjrNf+jgEcN/YqKSKtMAxD/EhemuNgSq5tKaEqa8xFOPEnIoNB4J33NpO4c1B64poIto2LqYqqK2uObmmrrXak/qGR3G6m5k1W5FKVxSLC/v/4tMf68f/dznIwZldAA30C7iXfih4aMeXo/+Vl1CD24rYIuZqEq5pqy2sOqRejKj8YZWxNyLlXd/yru8WHwVnszlkOgyPri7gK0yy91vzHKJL/dWxMRl1KJSqLozx3qEOMhjD0l4Whb+v/y8wYF6qfk83nds8H7BmJSBpW++iUdyCCN2QCT+zU069vCC3tOQp3F6zR34u1QbcGEB4RP42t0FRUNCMz3r8T3VfSY2WWASrvxhZ7Zl/c5seJo20ePMhodp+JjK953ZcDENH5NnvH85EED4U/qLFtNHGf+P4l8A/kYCAfAPwU7n/ZexEv4LsRgAELyN9h4qqVHUxScnHrQMo2qAf+rUum554bi2GegQRPuc7ChMdyq3Dra4UETfbl+PYfeY7mYrdUB3zeLET9FdpMYGYf2LlVYP9rXm+15avUrg5kODNiV99yM/FzhM6N7GSqnSavmJGyrVooL/VUsPVQ6eOA1XfvjywRZZu9TcKw4ItCP2fgM9ahNkPJNxzjE0HQBvgD3pJPYmnVm/pwuH3JIubaqj6cqN4tx5LatLbDdqTE7csLAhSR3qrkPwhfoCCd81OR0EGSHx0MhQjV2cylZAXGMseSu2H9HBKol9HEwIcto5oFvbeGsZxvDu4FEjpDUu5cTGccAHvzoiPC+MN3gwuH8PHFlvO5GO5dfztp/H5a48DwNL35/8jkJMsRGLQ5Z4D+VOIv7jnA4VcDdZfQOp6UNeUUEshyhZqxwSiZVKiMEyia/4mHFC+U8I"],
  ["400", "d09GMgABAAAAACMwAA4AAAAAWTwAACLbAAMAxAAAAAAAAAAAAAAAAAAAAAAAAAAAGi4b0UIchVgGYAB0EQgKylS3EgE2AiQDhEQLgiQABCAFhE4HIBthTUUHYrcDQiKqtxVFqeRcKvj/kiBH3NZzq0BUJCUEtWY049ttbYnFo8S2FaKgzGjxLKu2gKF9UvF2FXXFwZ6/9/3s+53UI+IIqMFC4CKKUXIbRP1UR2hyilYeqP3St3vwIeH9d5wUiBWBo/G11Z0oJl1t6iprXO8Hfm7/524D1tAjZVSvYQEbrIIVGytibORAGSAhmJhgNOjTV0Z9HyUWKvrCKuL190U1UTGG7l8YdCbjUaiwzHjEghIsbIWtkrVAwqVC/Xxu5RdtmiqvT1MnRZ9avrVi0kXM9sQ5MVYMdrEZdBlhGIGFMzV1FdRYduAB6fafJiB6gMPfa+4/dqXRmkIhZBRBgHEmVwD/8e9XutddyXKSt3f5RRXACgAqogOBgYNYSnYnTSqEjqBiKBkbEOBLoP//tizTuvOnd0bLtcvRuo9PL1EQsQwc7ckNkUP69X6Vql79LlWpe+h3S7zUW6Pj0qAGSD2MJsoWQ5YWe5ZlQIomNWNEFDmyk2DSiTI7szOCNHOQOQytvr8UKRw7QhvPCE/N+v63J9L/z3p3BztaFVMVERURFU/N1F+Ws4rPYaEEqRFWqOz2eN3fKQEYByAKkIwPUcYBUccD0a0bokc/FAToCoGHQiOAvLrzt0EyzP6hxgySK3+tGyQ3vX4fSF7XdraBBIhAgIKF1lb1puBgYcVKlo2Bp4yKkQQIUGDiez1268Duy4EzXw6YXD0SJtZyR53TAJH2m9n4WhhgfvTDiZ+zTblm5HD2dXYmbx5FBV3KtmV7CgwuHbup5GCP5dHY1wrFyK2ieWy4OFs6xx7lDNyPZUSQEv2L+x7I/m+5qagoG5ExrZfhd9iXBHgChur6vl346/ddWqa7H+48SAa7YTGdyD8WRa/ZiM//FqhFfLqUfOZmZyWyTBc57MoXX3rKEKdaRH6OAvpTSGuoK+Tfl48y7d3hoWxf2O3fRaCw4hkP5H2OZ08yjGZnzOGjSR7rq2NxffPJjVcPmwMc3v9w1pg///jzh9XdzaMbsotAbsUz/i9RQpnGRykCMBl0iglgM41sLt9RvxdM9KV9VXWYtXrlOzP0wimxlXs2oFqzEq3KugK1pgW6Yo8oFBjmaKh6i48sPbRSWs8LbGMHezjkxuQ9j80CklSXo89MKIiBrUYsI2PNlirLUyuytlpZO8w6MbCDXexhHwc4NFnTfGVa1rWlOhJdXT0xH7LaDxJm9t/SAdLomEedLmsxtZRYkVbVyGvCumtTyWAyy11ayFCDIBYVKHJ0dU5x+IZ4d+VNOyVBWi7pwjp6upX1QH1A3tKCBQwKIktslDajY9qLBTJMQJAhBMtJs5TbqCDAcMQBwEbeKewqe8x+5gOSfulR6ZgN29jFHvZxgEMciWPzM2Se2iGQoBDsmkIxtqKMERlqEI4pKuigyNHVOdXhR0LJcQCOCgIMRwhmZooW2+ohxxEEcrioqBnb2MEu9rCPAxziCMe7Lz6UQCHCgZZYGMXBxvP9PSNYaQOiTXaIhAiGhoVDQhYshICTV70GjZq0QMEhIEALFQolTJhAUaJgUFBgRYsWJFasAA0aIJo0QaAQoaFhYGFh4OAEISFBBAuGCBECS0AgkJOTxqA1QqPIDFoLgPz4hwgVLlIUimgxYg1YZY1BG202ZBuUYOHCkUSKFCBVEA1ODGy0WBtrwEasssnW2IEGbbyNNspmO9iQHWTbPRMg0IYxAYCIuW/9Ag1OsCwkIfCIAJMATh4kokr0Tk6nj6tyVhQ0MP9AchKAISDXlz4ngOsAN02GAry2+ZIky5MiE0GqNIBBR+0UcJuGgU4bFBcGrn5gWiKECQUSwDWgLwZFFNCFLMzBAGHhAdTCAiD9xugoLbzRIndnJ3/2A4x2dx0sBMbSF8cj/7WuF7oYKA1GhuKKfvVwGWqb9ynetrG8jpHihMVOGOD6wkJo9Gb6Mn0fXod/n3ZU0Wk3OTjrvvRceqn1QjrR6GyFCZ9Nbypy+JdpI80KGR1i1mxUZ4rL91KHG00Lb5ogOa2aQoL+hyfUchgMaG+3xwRLAC4E85BFrxZM18pH6sunG1TF4akH9O9MHkdb3EjRblGTnebK4w8Q8u0mA4dfq2/Exy3gWGteuL5Rk23sOrbO7d8Fwr/yKfdTl8266AYqjLExuEpV8bE3cPl2u7dEsLcMzla9XgZhB28cbdbvPLQWif61/8pPz5qnuzj3KZzV4Mv/f/vx4GgD/HD6V7SGVHVUtqStr//6YLJ6BqvBj1bXA299fzqfrqsoFePORCOW+9c6ripT/uvb7bPrOE/bQ2qUNo1XfM+B+gHVjoN3Qc5u02MQHnOUQIjwboQnFVS2CsR5cLnZmlCJ59kI9GpC+4+hB8ajwlHUGK16Lyjgs1u/KRvRtk1ktg1HayD+5XIj9nTNh7HjjqTNOqQ/oB5GsonVESXmFR1nyKzSz0tASdFhGMB7MVKKh3g4Cg+PUkvRvmB6Ros1LlcYoP1KFXRMGVRp0TSZDOnxJYFwrb7z1T4y6/On6b3t3VYF3sOfpvMRYEGedpJ53pip3a+PemzcsDlCW51u0QWEsh9c3MzMIrmVXDvsam+QPRQ8R6kdH2DFwin0+Q7scP0xRYvLMOh9dOXMfkHbM+W7mdIiDR8iqK90j6ZPhY3RIefqj/5O0jaWJQztrXpH4VA40yF64BJxurJoUPltRTzA05gOoLiMP0+RoB9XoJ+7OfI86xgsGcqM+r7wzPwCDpsPRGlpqnDWszrx68s+M6JLtZmmh/Oewcw75gaQTlRVB/vYAHvW5uaYQn1aj1zrVvlSfGxV0iX2Vu0MvjZtDH7bu36kgRx/Tf6q6l66JgWD4uL0i3vOul8u715+VFT1Y2d4xrhvP69Nluk7F1X0WKeqCe2n61oe5Vlbn9B/VlPXgbt7RiLOx8kOzzbnLdIPsSus+siJvGdTnEy91E7QrJHIp686PZqfTbjmKhZPsoaSp96s5qJWkXoCY9HveZ5WddnqrA8q9tljkIZ6e4Nnx2ePv1xEkV6bAlra3cxQZsmWwNW2CW0kj2/rom3E4aRAGaavv6qoYZZ77A7BeiPgjwfsLwiWnWPtd/s+2RqZRHf2IR20D/WeGQwu3ZnDaMM2Tme5g2LuwvqPwl0J5lDvDtQ/03ldWJrvmW+YGvgLG3ifrv+ZSw1tsZ5s2YshV1lzqZpLkzJdbS3FdlrbfxUKb5VhRuDGlh/noFhCY9YkJ32uJULkTl0vf5oGpdZqyGhbyhrHYaJkrKkK1lfFv5VO/gXrY2htZcoLnd46cueRAVBRWgYHrBVFNzV0W4gHSnrnta4mI1NBOsKWeZrU2LFYPVSUNGm9iYyM6AjcTDsw39/pIr60ZvSddN98Wmn8lwbu4P47PnVvvr1+I6CXJbSQ5K/VQ1+acds/4Mqfv6o1TObS9nZvm6jWajfklnGLRafbQvezuklNg9521Dd4PtWgWneJPVrRRM/1Amf0yVsYK88qJx7Eilcd0nlNXKthsNG/xYuHTGOKGcPWwFJlQS2ZcT4H5MaiT43++c64P/vzdsN8qvsa9Wiv0NDT7u1ZZCdd1/0Dul0TCvR3LOARXvzLnuo8YO9kdQNbYxjqcRS/nQAlxqOO9ruWxUJivjbyfPM48Pylod+pT527Gp/2UZduek984oj7pFrrESAUqkqEk8ayzhRc1DQ62+161+xGD+zQIzv2PS2LudBT1ZhrByjFl6Kv/SYxP6Y4oLviX62D0MSqgIIJOSY/oEkxVI+piffiAC/gCwtDMYvR/9eaZtN+l4RalnV4esb6PNNN2DFlx1updwtfUl9bWCGs4lWissGzS9YgTJMwLb2jB1kvsj5kiFxoWGQhkqVIlSZDHhoGFjaOQkV4ipURk5CRU1DS0CmnZ2BkYmFVycbxOF/rgQjSXQkgu6IUAy/+G4EMDFCBM4IlSgW6rbhGmRSj6k4KFO6Vi2IEADPgKRqt2FcXRR50gX0BYLaGEwuXawRgyGsHFSI4TkoEeiZZ+DEaUOIg938h/ZvQxiKWWmTfQ2n5aGQxtNuqJfcLKX4ttfvSyOkRGZypkYVs5HIekI8CpjmgMyOD+fqzLcHpQqECRRh4GIpJlHWDpFdJCdlZFb1H14Zy1uuaoSEj2YSauZdZsHtr5ypbsjXi6FQd2BtRn2+A19SBiNy0xITvpzpOPCqBYqKty+rDdifXHY+AIGCDYkjigo0TbxNRbQKBjVVsBxLZZM61DdqvcISxlQRZWhOGbHFLzdjdx9Wpw4ddFXYXOR1Toj1mosSo6UFftOhBaigRUP1THwovDlE8CtItUM92L3Om22+gXvkyDmBBn1gIsSJ4CCyUxhFOboTVGfiYaJIOHWyHRMjSmgBYMXYyTv4xvsgUrUf8UeUs8sqcFwsMLBEnQRIK6uQC0MO5lpTrri7UOXG4EpfvO8qClgO0Aa7a5E4wqWACZIADArCkRwUH+1n8IyLPedE0LGk3HhEBERgcugn3hEgRA4GCgxYuxLOAEPUbh4vhS6od2SQjupNe+R5wHVGuVNESpQlVIEGKrqRmlJSqpzHYI4wHY0zI+TiVviR32p6VCfQHT6/IRioMuKlqgKtATo2EhtQ7Q+QppjaUq0LKR9mIOthh7x5wHQKcJYBHcNYBfm7N/I7os9YWu/6nUciETMgazgm6ufJ1wvBt29JW2HXv3VMdjL1uaqiFkddL63xwuFr0yNuuVj+c8qMzook6N5Y/CwOLCUBuJjqVzB6B6I++9O+3OuNBS1fDc0UKAmwl0CJIgECAimrBMKxH4M6xlApPXpaaYc++NCZPPt454C9fDpqM6pNAPOKzpznt1yzvuDUqROq3r1KUE86g06J97IZvWxeQB0b/aQh45dACoSEWILYBASgv8O45+weD6IKrkKR+uUKPMUdjQBzjms8uQOAJjLurpgryk/ZDrIRKQ8UCpGOjHZ0mj5ZpM4+ArXzq49dDAdVto5ElEMIYNNygMQ6pHtDZqn2V0Ap3mMdzrAEb8KPq5gG05snaoc+aqB+K1gpbpScv1wdd0er9OiWWSh/LqkJtFOjiYsmdGSHwg6w7rg8nW/6qkGHCRnYIAPFdrAQ+wjc6nGNUFkCcCECjAzEYBA2gJsu+PKRSzXpkL9Zm/x+C9GqGe0AAhJc4A5yGB74yoIJGvodj1OgQI17dlU466/xKxOne6bnTZ09fHJ3g9CXCxw6/M/S/ft+Tffqv8ZnumeaZ4pkUEFkaukXAiS2sfhJ/QPkNTH62K0OjZZFCwOqRIkbVqvQjSaE+hYL6P7e4oIhqG4rag2UiISX9cxyydmhGX1i98epP31e5OMoyEho6N8bMiYHk0KtLtWYQ4P1ubHLz5WrmpWs2pYilfziZ4R4oido3g7ANDKhH10haw2uDSZasWytE25jV5Qurs3OfbUp3yjaGbAxYts0Kycvry05b+pSGLezsnNahpVl2V2c4egoJsKallDipkv1xfDDoowtSRydfzscqTfMcEn79aqGK/8frD0OUSRLFsfZIWSgBSwYHaJsZwfsedT1AzAEEp5+9IGg9G75fcNZ3Fej3SLHoEaF3KjAXDtuAzBk7P5kjFXBzaA1eyLYsFItSzde3vrpx6fq/Q0+LJ+Wj/IeKCg+2auUMW1+dnEz1VDy2arkM5r21Lz59Jg/g3hmxDZksL+bI/Jwz79dZCW/X5syHdRbCu7VltzfOh8BeBuYZGB7j2sGWWBSgCocvrLZasRZevvyGr5dfwws9i3vnu59Viz0L5Vw3CdEDPFeLowla8eo3TgS4n47EmA8grtAMy2Y950xcxQiYr0ja0fV1zhmp59NyHxqseLUEQrDHYkTs8bQXGGFxaFLmK6Xrk+IiOCXacnDlJ9ITzaScdupyJUvTYr1iTb8UuxYXXaKxbcptLv4UH78FDLGES/zYHFYpQ8xzc58bFQNyB54leFW8S193O7mZYY0XOUiT1S1Sfiat7YZ8y1Yse0jYlAtj9iS3+X3N7wiVV6QfPJAJ5UxWc1eLnb2flRDvB7SoSU60li64FeW9ylo4lcWSHo0dIalIJ8S0rQMbTjExDmzRcmk+FJxkSBkeoH07pxHlQfeLwFg9tCuqpOB1EgHQYlZCTeH5bCCedQD3Vn5uCXQodQgVREolewY5lUMJ8moY7yXuRGpqimHdCEYamzW7o6u5lWXp+hJBz9pLkQH1i1t3OeqbaKQJ0Q7pBEK3pt+4/L3lCL7EE8Wbjn+oQ6IpNqRzFsnV8QLtUddEq1tSzly0oRlEh6kRAkjNPpp3QtaD1knjiQRrtQirqelMjMtxA7wbZKkkmcQJUo0Q6jkSczAurdYUh+Mwa3QregkBI7m0ToJAR8HEHmpzrci0GU4sydfmrVw8Ke9tG9lSOv4ycnX1s2yePMrvt75SGgW0Fq+cI9H7MC3Wxq6/NLXG/scLR67RZvmi1tR5Ss035XpScBhBeEgo5U82zXwMX85QAtgpJYQLzaMyssp+rlbb3ZjV4cN9OjcdLA0Ihb+zPWW69SihQiKpC41QPlW4HGKR1uSa7scpU1QQH94oXaSPUe62uKMOgmIR3Z0WH+FDM544an6elVZ8CHue6UDkb78/AEc67hoPx4WM9dB64JYq+q17slNO6xaHh6mk9C7JqDhSET/R4/Anv5c1okQLSy3iFJkTS8EEZ6kpM624SsPVe2cthY/VQVOW2zRXwdU1nksitFuQHZtwbpzKr6sWveKKK1TP5OTpCZbxuYqeyhWhT1jJ57KQsh6+xhfP3ZTqNBdR1lFwD+Wl87dQniD7La6hMfLUTh5bdFhsiftWvowPPT3o0YQKvAMTeq8V93BIuvucHUDrGyXfmanb+3Kt+fh0pI0fZlxQrCcs2nTuD1ueFE+rxznh6r2+29avWbq+fbHzS4wmVYfQzPIVM1yDWeoVa7dstXGzLVoCj3VA5ypfILH3cDBnnuEAj9aEBvf06mlXLMgEkYtZQyE/0xBitt5eGHpnMAq7bPhQVwh4c7pcrD/brYh0fJtr027PALza8a/fCD++3+SzeK4KCBrs7yPFqfIGiZTsQ4qnUj0mYzPMJ1CGIt0DLlbmcvFKjxTOfbaqOHrlnLRY+8hf1WKgVN0PV1PmcqTaYb6yAdUjKVi8tO5nImT7keLUWZobKCXXcGXMpOWd/K4ETone6VTUl5AIyJKi28Tyn1XTqeTn7CjhJQcuuWK3PBj6Gk5KtTjkzPe6nTb33vSzI5+RsZ/jAq5upuzcqy9MdqGzsVkzfLnQ2SDy65kn+1JOUUJmacycVxKztymi10ov3wQLvHh+OnGoa/4f9LWuvp1W/ecSj/qi8Ey89Qf4hnBZlfV+I78jemMPf13m+yoGL+qh2yTlxiN4kR9b0FKnttXi+jpDLar0xMPrwoPv546o2+scgVa1XYVrsUZJStPTWr2RP/qi2qrLjT0dbpzq2CeDEl6+4dbgv58p5DR6GQ/eblFXe/aMZbWKHXlD7uRI8sTInVDnYc/h12rrr/v6iZv4Zvr9fQuhpOre5fbBLXqmUiZ32YetKiFXbarMPTKXEGL/KdJLU9q7qr5SK3tvqpL2ZyQR01PdeSzhjH50+juycxlLZND4IAt/7FM0zyyM0ypqrj6BQ7tZCRINCz9XhuBWiyRD2pAZZJJCyjZDSCsykTkYkkZLJydEE5NtlJOiSdiuHJAlLk+pc8P+qBZRC2x3vxu+MsG8/TczfEEinrolGxPiSWZ2Dry24iAelP7LCrEm3ZxXzZdnDajhzyd8Ik6SZ6IJNLKy4nJVCWWDjnQ11dTX7W3q8llLOT6Z9PqsGNJIvtXdhuQRbTgzhGdSSiVmpUTuk1hlRoOcxZRwBUVyIStcqSEPxmm7mpx1rVVqFs/aIQo1O6V1g8th0TxkVps+MX+qVWtN5/5q/hvmpOaVfn1ctzZMSOIby6RqZ7XRYLFrWNbig5Kw5L49anPMl39W5TLaegdb24aGgE3q3XxydHWWN8nY61C72hyqJfu0Ie7w3A/55vqXMGtmG4q43sG19d6hzS0yabVNramqHK6p1KhrbLBgoizzq1+XwnrSg7V+V4nIpbjJNNH1Pd4LPV49nWm6qRCVw7lSCjqVpUWF6tJlHLawSHRog1kjLLFqVy/vsxIhUEjVrU5V/EZdSE1krojBr3AfDNywpoZd0rBp3Z0tm30D608cGMhqphp67WtkW2ps+2psW6o5ELb1uOvc71Ye4H+6B/f6fsO+W5p9N/WKQzD33DHRMdSx0mNlELwGhg95BHrjjYTMi0YyJ0Uasy2nLJ+tERbzyqXCKL+SfDtdt7zrf9X21PISVqW8mHAM+7W73g3X9ms20/214qMtl/9EZsuH8lorRTudm4fGqrIJaaS8NpuAoapZWqPI7VYoKjJycuW5N/ESWWFPEDYrjeMY9A+dOnVo98LbL56+Nr2tSVcU7RKd/EHRNOopKZLQpG1rW5QCJVTbKJct45lt5fdZGxzN4X9/TJ9YsQIs6BnwdjmVfLHhh63Zax1DbRH+d46XqlnL1OzSYykBR7QOUWmZQ6SFTaTdsw8OHbz9aLt3tCbNWJqfVd4m17TsP/L7ziPLRvT7v2HbN9kg4vrM9RdevSRbzkRclt48sGeI/IkwAIQbM+dUtR9JVdK/PHDcPHND1fabXqWHdaTdlx8cOnD78Xb3PluW/h/19tGm0aMDq4ZfXObq7Me5fpWrqrmUHsUG5R4z3UPntNDSK20GRFd3tHtNWLJMXMgXK8Q/mX9y+zsxdycUyb76relHkFvuD/u8zdN4xc3tHjhqnHH+5fvT55wxxOUGTJ+3Tk/Xz/QOV6nHd1eVGWasekLOQjQp+fqdslFxl696f/thDCilIRqntQ923hvsan/cmvLAaFTLpP1OjWC2LYhEGeKdxJ361+fF/uXn3CnfB3mt7BGUxh6fRWP1loeeYblO578g+evi/oGV+0FB6tjeE16tSk+dPqZzaTi8qlJnyMdZhw1rvfWu9fbY8tL0gk1by8xcJru6pCbsw5xD9q3dUGxuf1ONUb8Jr5O+3b6p76b5hrXW+9LY2HrDfLMPap2oy5VXQ786EqNPDSsh1f7a5Yoh7KuKUO3GIDuC156B5jqouH2b2A/oocb1Vfcdsesg6kVU5e2SL/tdVzhQbF7y8SHHofTpkZHpFDjUqw7p/6q3pazVPtNuSXoOwvbOGmeVS2eXwuenV/n7A4/ByllwXVO/+Jdu/NOoWnkdLsunSqfg87yylh0tsEBS281iSZVeiT8eS6FdX/Z+ciBFEtUeyfeZzNXeCt376meG2VJ6TXGWVFHRponYH01xa6pASuI5ixrN+hl94kw1k1+3ZtenG3bNKPa4mo5VNe2qaj4CaaS27bs/3r27+SC/X5RBs3tU7voKc22Duo5tf0M2ABRS48ZdHf7Nu+v4dsY2qn5GX+lwcHsVe1x/IkEGE0j47ZStuz9+7BHNvjWb2+JG0VqnV7mM1TYh31HGVaDFNo1IWGWAScO4RqhxasorVAlNRElUJHVLTk2XsAvi3mrwG0qX3FRFukNTFJmigxOKQvtSz7pN/o4NG2v9LLPc8LC7b93ljF222mMt2VWZPogwop/RZ4y5CrkGp9OgNwh4/xYV22uU8LysprYm6Lj+ez0cllXXVmNNK5Ju4eUZETwZS0+TFOss3ObG65fqx08/FDtPE94RtMGI5jtFW1lOL6DL6X/3mZh0mbFc0mwweWuYMpsZb9DTfstjyh06hcGVV+0ctqbWWnHfUMAtFRbyLNUyyCa17B/+cZzQ4mMvV2jqm46hrFGnrzjsv6uf0duHq3l8z7pdHf7B3Q1cJ/2gNYJISSI1gfDffkOXsKt7vJv2tPs37/YUO9iaCj1/inCaxL95tlwVlxbzM1GBiSxSe5WA6HKffltZVlqnj342Pe2EiKAhOeTFgjqFYpjd8zTZWZPjpwrXReuDTdLiUrcTftA8hUTBMAvNGwwblguX52ok4ezAsovwh9Z6nC6Jnsf/71GxqUaDNXxvsA5UciBR/8Z3lpHtI9st8GXF1u/Km3f4dphbdzTvKN/6XUXbbqiumgoa+czRdLz5uGPfR2cJ9nV3oONxYg9JxQ3PYlBNd753HFg3us72m0v8f7i4Q5zWlCDuEac3cUC0N82gKLevYmdkyjIz2KvsinJDmjLBYB8ufCIUPikcthsS4OVWg9EAlr2pygS9xLFPdbqnffoEZaqNk3PSs2RZ6ZxvSeiNFhHH4zKdmQk/nUCHkIGEFkEWeKTc+bn8kbhMy+jKV8b/RXnlKvb79BpP5VL/hN9vKrEV0v9N01mKNOWDah3PlGX8l91m4fUraBJse6FEImTlNr9Ve6Ks6qh4aq071SQwpMI21t+hd56m/GdujzvySme29Y7qWdSUaAq+jbohugH7Kt2rigXtmWXb0P+lZl1Vwl+Wsc4NLP5whF6WwuQ5Tf2L+h2adNn9qIJ+5FcvA7RR8r27bTC5v18tUkPUVpr+Fd8Jknvf5U74cxJCtkvIcMN+JXjlFRZ6d6zo//fd+H9XSDv3YbzDIGWNYOLku19+MSZOThK/At76ZaR3v/jqFXFSshhOrBHJU6EMdK/JimOpu1PDwE3rHxKW7rD4zSSrbw0XDo1g3J9yAaZ+PDutUKtkvXEuXUL9fv8sfziuH39DsLe6tlqXBqLrk8AeM8wYkqTvvafC48y9NbU1fZ3CzmQrGaR+Q4XnpTHZYEmZG7lGprgTiZGB/+BgUhDawOYJeEWQ9G322oFLOVFfc8gx5CJrVWTWPyzOZ7kp86GG8n1wJrBILMgKqW5JJ0Q7EhLzecXZ+drC8AXa75FBMWwNOX2ezppNY3FvtyYxpXyILSk7zjz2eckX6cz04tebd7XARCBXws0ka3ojcRSVqD4l2ZpEP/N+6Mwi4xTRc7OQIxSzCxVSuBDIV1jU5ddSVLqCK2nBOiUXG/qUkpEji7rHY4iEjfKymiVdJZ0CT0kXbOAP5RxjfFgA7wb6pPwCwdA7tMyPPR9n0t45KCjoPxDzLiX6S9pX+V9TjsVT4xOEnIKEeCq8HJh/Py3MwbV/9uiMbEnmGT6j7DtMYbHcpNOOp6pqXxF4RR5BVyIVEEff5AlXuQ1UV9l8li3EuMpmsDSTZfJ6V9lcluay1H/68K1eAah57erc70vVwYJfsAT054C/V4s/AP/ud379d8HpsneACiCHAggA3zXyV8u68Gwgjg/uSVQEFQEQxsBUdrzsxcwgxkA7WtbguolXevLSs9QodjBQ4Iq8el1e/fb5TkBuYlYTVspwosCNVEEMiuLETDRkpWReON3eyi8K6FSyItsGxv05dwnMAFO+muH/kdUROv5DWxNN/uKIOW5oeS6YBipwjUMQvQBWD43wBicDQnOYIvVQAysFRADopAMmBpklYZLucDT0uii8XoOtVOBnCdDjnDXJkAkZLV62SiAqCipbSuEZEXpHVv0KEuMHmE3haWtfqOjdTVVT1IfyyiYu3Pb6fAubcUF1HVI/C6gPZFWHQr8x5bmZNS1vQIlbkj5y1qnzUoqQg/jW4zqq5mzIPHI80MOGPJe7eT3/HeZbORAF0R+4Afgec5/D79JniELUAAOakmAljrJWSfeLnNJjlgm9OrDLtaCGWY11zvPFpKD9HiDACbkAADpkdl8ZOzRkEAdgAZwFBEtPAYXsTAHN7FIBQ1LkQgBPGd/5gUpqmthSy/Tya9KgUSeqTHWyUDHQ0LFRufWi9mhfHzcmbisg4y5hPPxmPh9VKfv6YrS6A2Uv4eXlO3smpi9Tq0NTE8sPXkpqTdt18dKxv8ONOqGHkRt241O715jy0cJZmfjEZKiT+ejrfJb8uJ/V5MHyF7c66ldbxiUypdWScnVj0nUNvPwQdM7Pt03DxdeqVgtvM9dD97Azg2AbDjbBXYHDltGyJzY6hwE="],
];

export class NhciMapBrand extends HTMLElement {
  static observedAttributes = ["sources"];

  connectedCallback(): void {
    if (!this.shadowRoot) {
      const year = new Date().toLocaleString("en", { year: "numeric", timeZone: "Asia/Riyadh" });
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${style}</style>
        <div class="mark"><span class="ar">مدعوم من</span><span class="en">Powered by</span>${logo}<span dir="ltr">© ${year}</span></div>
        <details>
          <summary><span class="sources" dir="ltr"></span>${info}<span class="label ar">مصادر الخريطة</span><span class="label en">Map sources</span></summary>
          <div class="panel"><span dir="ltr">Powered by <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a></span></div>
        </details>`;
      this.attributeChangedCallback();
    }
    addEventListener("pointerdown", this.closeOutside, true);
    addEventListener("keydown", this.closeOnEscape);
  }

  disconnectedCallback(): void {
    removeEventListener("pointerdown", this.closeOutside, true);
    removeEventListener("keydown", this.closeOnEscape);
  }

  attributeChangedCallback(): void {
    const sources = this.shadowRoot?.querySelector(".sources");
    if (sources) sources.textContent = this.getAttribute("sources") ?? "";
  }

  private closeOutside = (event: Event): void => {
    if (!event.composedPath().includes(this)) this.close();
  };

  private closeOnEscape = (event: KeyboardEvent): void => {
    if (event.key === "Escape") this.close();
  };

  private close(): void {
    const details = this.shadowRoot?.querySelector("details");
    if (details) details.open = false;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "nhci-map-brand": NhciMapBrand;
  }
}

if (!customElements.get("nhci-map-brand")) {
  fonts.forEach(([weight, data]) => document.fonts.add(new FontFace("NHCI Brand", `url(data:font/woff2;base64,${data})`, { weight })));
  customElements.define("nhci-map-brand", NhciMapBrand);
}
