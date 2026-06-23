const actionButton = document.getElementById('actionButton');
const output = document.getElementById('output');

if (actionButton && output) {
  actionButton.addEventListener('click', () => {
    const date = new Date();
    output.textContent = `¡Hola! Has hecho clic a las ${date.toLocaleTimeString()} y este proyecto ya funciona.`;
  });
}
