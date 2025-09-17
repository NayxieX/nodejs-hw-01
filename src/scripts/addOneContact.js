import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  try {
    const contacts = await readContacts();
    const newContacts = [];
    newContacts.push(createFakeContact());
    const updateContacts = [...contacts, newContacts];
    await writeContacts(updateContacts);
    console.log(`✅ Додано 1 контакт.`);
  } catch (error) {
    console.error(error.message);
  }
};

addOneContact();
