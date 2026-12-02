interface Idata<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

  interface IUser {
    id: number;
    name: string;
    email: string;
  }
interface IProduct {
  id: number;
  title: string;
  description: string;
}

const users: IUser[] = [
  { id: 1, name: "Ahmad", email: "ahmad@gmail.com" },
  { id: 2, name: "Mohammad", email: "mohammad@gmail.com" },
  { id: 3, name: "Sara", email: "sara@gmail.com" },
  { id: 4, name: "Omar", email: "omar@gmail.com" },
  { id: 5, name: "Lina", email: "lina@gmail.com" },
  { id: 6, name: "Khaled", email: "khaled@gmail.com" },
];

const products: IProduct[] = [
  {
    id: 1,
    title: "Wireless Headphones",
    description:
      "Bluetooth headphones with noise cancellation and 24-hour battery life",
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    description: "Backlit keyboard with fast-response tactile switches",
  },
  {
    id: 3,
    title: "Gaming Mouse",
    description: "Lightweight high-precision mouse with programmable buttons",
  },
  {
    id: 4,
    title: "27-inch Office Monitor",
    description: "Full HD display with high refresh rate for work and gaming",
  },
  {
    id: 5,
    title: "Laptop Backpack",
    description:
      "Water-resistant backpack with a padded compartment for up to 16-inch laptops",
  },
];

function paginate<T>(items: T[], page: number, limit: number): Idata<T> {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error("Page must be a positive integer");
  }

  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Limit must be a positive integer");
  }
  const total = items.length;
  const startIndex = (page - 1) * limit;
  const totalPages = Math.ceil(items.length / limit);
  const data: T[] = [];
  for (let i = startIndex; i < startIndex + limit && i < total + limit; i++) {
    const item = items[i];
    if (item !== undefined) {
      data.push(item);
    }
  }

  return {
    data,
    page,
    limit,
    total,
    totalPages,
  };
}

console.log(paginate<IUser>(users, 2, 2));
console.log(paginate<IProduct>(products, 2, 2));

// {
//   data: [
//     { id: 3, name: "Sara" },
//     { id: 4, name: "Omar" }
//   ],
//   page: 2,
//   limit: 2,
//   total: 6,
//   totalPages: 3
// }
