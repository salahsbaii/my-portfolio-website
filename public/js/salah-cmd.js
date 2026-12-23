document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-terminal-form]');
  const input = document.querySelector('#terminal-command');
  const output = document.querySelector('[data-terminal-output]');

  if (!form || !input || !output) return;

  const commands = {
    name: 'sbai salah',
    university: 'The Higher Institute of Computer Science and Multimedia of Sfax || University of Sfax l’institut supérieur d’informatique et multimédia de Sfax || جامعة صفاقس - المعهد العالي للإعلامية والوسائط المتعددة بصفاقس',
    email: 'sbaisalah123@gmail.com',
  };

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === 'clear') {
      output.replaceChildren();
      input.focus();
      return;
    }

    const commandLine = document.createElement('p');
    commandLine.className = 'terminal__line';
    const prompt = document.createElement('span');
    prompt.className = 'terminal__prompt';
    prompt.textContent = 'guest@salah:~$';
    commandLine.append(prompt, document.createTextNode(` ${rawCommand.trim()}`));
    output.append(commandLine);

    const result = document.createElement('p');
    result.className = 'terminal__result';

    if (command === 'help') {
      result.textContent = 'Available commands: name, university, email, help, clear';
    } else if (Object.hasOwn(commands, command)) {
      result.textContent = commands[command];
    } else {
      result.textContent = `Command not found: ${rawCommand.trim()}. Type "help" to see available commands.`;
    }

    output.append(result);
    output.scrollTop = output.scrollHeight;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  document.querySelectorAll('[data-run-command]').forEach((button) => {
    button.addEventListener('click', () => {
      runCommand(button.dataset.runCommand);
      input.focus();
    });
  });
});
