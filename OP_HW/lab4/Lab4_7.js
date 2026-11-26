function ages(persons) {
    for (const name in persons) {
        const { born, died } = persons[name];
        persons[name] = died - born;
    }
    return persons;
}
const persons = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 },
};
console.log(ages(persons));
// { lenin: 54, mao: 83, gandhi: 79, hirohito: 88 }