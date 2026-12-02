import {
  Expense,
  ReportGenerator,
} from "../Exercise/Ex6-cli_mini_project/Ex6-cli_mini_project";

describe("ReportGenerator", () => {
  const expenses: Expense[] = [
    {
      id: "1",
      description: "Keyboard",
      category: "Electronics",
      amount: 100,
      date: "2026-12-01",
    },
    {
      id: "2",
      description: "Mouse",
      category: "Electronics",
      amount: 50,
      date: "2026-12-02",
    },
    {
      id: "3",
      description: "Food",
      category: "Food",
      amount: 30,
      date: "2026-12-02",
    },
  ];

  it("should generate the correct expense report", () => {
    const generator = new ReportGenerator(expenses);

    const report = generator.generate();

    expect(report.totalExpenses).toBe(3);
    expect(report.totalAmount).toBe(180);
    expect(report.averageAmount).toBe(60);

    expect(report.expensesByCategory).toEqual({
      Electronics: 150,
      Food: 30,
    });
  });

  it("should handle an empty expenses array", () => {
    const generator = new ReportGenerator([]);

    const report = generator.generate();

    expect(report.totalExpenses).toBe(0);
    expect(report.totalAmount).toBe(0);
    expect(report.averageAmount).toBe(0);
    expect(report.expensesByCategory).toEqual({});
  });
});
