// --- Get HTML Elements ---
const outputEl = document.getElementById('output');
const commandInput = document.getElementById('commandInput');

// --- Data Storage ---
// In a real app, this would be a database. For this project, an array is perfect.
let contacts = [
    { name: 'Alice', phone: '123-456-7890' },
    { name: 'Bob', phone: '987-654-3210' }
];

// --- Event Listener ---
// Listen for the "Enter" key being pressed in the input field.
commandInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const commandLine = commandInput.value;
        processCommand(commandLine);
        commandInput.value = ''; // Clear the input field
    }
});

// --- Initial Welcome Message ---
printToTerminal("Welcome to your Contact Book! Type 'help' to see all commands.");


// --- Command Processor ---
function processCommand(commandLine) {
    // Print the command the user typed.
    printToTerminal(`> ${commandLine}`, 'command');
    
    // Split the command line into parts (the command and its arguments).
    const parts = commandLine.trim().split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Use a switch statement to handle different commands.
    switch (command) {
        case 'help':
            printHelp();
            break;
        case 'add':
            addContact(args);
            break;
        case 'list':
            listContacts();
            break;
        case 'find':
            findContact(args);
            break;
        case 'delete':
            deleteContact(args);
            break;
        case 'clear':
            clearTerminal();
            break;
        default:
            printToTerminal(`Error: Command not found '${command}'. Type 'help' for a list of commands.`);
            break;
    }
}

// --- Command Functions ---

function printHelp() {
    const helpText = `Available Commands:
  help          - Show this list of commands.
  add <name> <phone> - Add a new contact.
  list          - Show all contacts.
  find <name>   - Find a contact by name.
  delete <name> - Delete a contact by name.
  clear         - Clear the terminal screen.`;
    printToTerminal(helpText);
}

function addContact(args) {
    if (args.length < 2) {
        printToTerminal('Usage: add <name> <phone>');
        return;
    }
    const name = args[0];
    const phone = args[1];
    contacts.push({ name, phone });
    printToTerminal(`Contact '${name}' added successfully.`);
}

function listContacts() {
    if (contacts.length === 0) {
        printToTerminal('No contacts found.');
        return;
    }
    printToTerminal('--- Your Contacts ---');
    contacts.forEach(contact => {
        printToTerminal(`  Name: ${contact.name}, Phone: ${contact.phone}`);
    });
    printToTerminal('---------------------');
}

function findContact(args) {
    if (args.length < 1) {
        printToTerminal('Usage: find <name>');
        return;
    }
    const nameToFind = args[0].toLowerCase();
    const foundContact = contacts.find(c => c.name.toLowerCase() === nameToFind);

    if (foundContact) {
        printToTerminal(`Found: Name: ${foundContact.name}, Phone: ${foundContact.phone}`);
    } else {
        printToTernal(`Contact '${args[0]}' not found.`);
    }
}

function deleteContact(args) {
    if (args.length < 1) {
        printToTerminal('Usage: delete <name>');
        return;
    }
    const nameToDelete = args[0].toLowerCase();
    const initialLength = contacts.length;
    
    // Filter out the contact to be deleted.
    contacts = contacts.filter(c => c.name.toLowerCase() !== nameToDelete);

    if (contacts.length < initialLength) {
        printToTerminal(`Contact '${args[0]}' deleted successfully.`);
    } else {
        printToTerminal(`Contact '${args[0]}' not found.`);
    }
}

function clearTerminal() {
    outputEl.innerHTML = '';
}


// --- Helper Function ---
// A function to print any text to our simulated terminal.
function printToTerminal(text, className = 'output-line') {
    const newLine = document.createElement('div');
    newLine.textContent = text;
    newLine.className = className;
    outputEl.appendChild(newLine);
    
    // Automatically scroll to the bottom.
    outputEl.scrollTop = outputEl.scrollHeight;
}