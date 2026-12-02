import { readFile } from "node:fs/promises";

export interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

interface ExpenseReport {
  totalExpenses: number;
  totalAmount: number;
  averageAmount: number;
  expensesByCategory: Record<string, number>;
}

// Validation
function isExpense(value: unknown): value is Expense {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const expense = value as Record<string, unknown>;

  return (
    typeof expense.id === "string" &&
    typeof expense.description === "string" &&
    typeof expense.category === "string" &&
    typeof expense.amount === "number" &&
    Number.isFinite(expense.amount) &&
    typeof expense.date === "string"
  );

  //   return (
  //     "id" in value &&
  //     typeof value.id === "string" &&
  //     "description" in value &&
  //     typeof value.description === "string" &&
  //     "category" in value &&
  //     typeof value.category === "string" &&
  //     "amount" in value &&
  //     typeof value.amount === "number" &&
  //     Number.isFinite(value.amount) &&
  //     "date" in value &&
  //     value.date instanceof Dateش
  //   );
}

class JsonFileReader<T> {
  constructor(private validator: (value: unknown) => value is T) {}

  async read(filePath: string): Promise<T[]> {
    const content = await readFile(filePath, "utf-8");
    const data: unknown = JSON.parse(content);

    if (!Array.isArray(data)) {
      throw new Error("JSON data must be an array");
    }

    if (!data.every(this.validator)) {
      throw new Error("Invalid data format");
    }

    return data;
  }
}

export class ReportGenerator {
  constructor(private expenses: Expense[]) {}

  generate(): ExpenseReport {
    const totalExpenses = this.expenses.length;

    const totalAmount = this.expenses.reduce(
      (total, expense) => total + expense.amount,
      0,
    );

    const averageAmount = totalExpenses === 0 ? 0 : totalAmount / totalExpenses;
    const expensesByCategory: Record<string, number> = {};

    for (const expense of this.expenses) {
      const category = expense.category;

      expensesByCategory[category] =
        (expensesByCategory[category] ?? 0) + expense.amount;
    }

    return {
      totalExpenses,
      totalAmount,
      averageAmount,
      expensesByCategory,
    };
  }
}

export class ReportPrinter {
  print(report: ExpenseReport): void {
    console.log("\n========== EXPENSE REPORT ==========\n");

    console.log(`Total Expenses: ${report.totalExpenses}`);
    console.log(`Total Amount:   $${report.totalAmount.toFixed(2)}`);
    console.log(`Average Amount: $${report.averageAmount.toFixed(2)}`);

    console.log("\nExpenses By Category:\n");

    for (const [category, amount] of Object.entries(
      report.expensesByCategory,
    )) {
      console.log(`${category.padEnd(15)} $${amount.toFixed(2)}`);
    }

    console.log("\n====================================\n");
  }
}

async function main(): Promise<void> {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Error: Please provide a JSON file path.");
    process.exitCode = 1;
    return;
  }

  try {
    const reader = new JsonFileReader<Expense>(isExpense);
    const expenses = await reader.read(filePath);
    const generator = new ReportGenerator(expenses);
    const report = generator.generate();
    const printer = new ReportPrinter();
    printer.print(report);
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      console.error("Error: Invalid JSON syntax.");
    } else if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error("Unknown error occurred.");
    }

    process.exitCode = 1;
  }
}

main();

