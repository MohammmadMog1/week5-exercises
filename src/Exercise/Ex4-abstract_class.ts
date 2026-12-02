abstract class Exporter<T> {
  constructor(protected data: T[]) {}
  abstract export(): string;
  sum(a: number, b: number) {
    return a + b;
  }
}

class JsonExporter<T> extends Exporter<T> {
  export(): string {
    return JSON.stringify(this.data, null, 2);
  }
}

class CsvExporter<T> extends Exporter<T> {
  export(): string {
    return this.data
      .map((item) => Object.values(item as object).join(","))
      .join("\n");
  }
}

interface IUser {
  id: number;
  name: string;
  email: string;
}
const users: IUser[] = [
  { id: 1, name: "Ahmad", email: "ahmad@gmail.com" },
  { id: 2, name: "Mohammad", email: "mohammad@gmail.com" },
  { id: 3, name: "Sara", email: "sara@gmail.com" },
  { id: 4, name: "Omar", email: "omar@gmail.com" },
  { id: 5, name: "Lina", email: "lina@gmail.com" },
  { id: 6, name: "Khaled", email: "khaled@gmail.com" },
];

const jsonExporter = new JsonExporter(users);
const csvExporter = new CsvExporter(users);


console.log(jsonExporter.export());
console.log(csvExporter.export());
