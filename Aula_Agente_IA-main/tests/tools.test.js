const { tools } = require("../tools");

describe("Testes unitários das tools do agente", () => {
  test("deve calcular 10X50 corretamente", () => {
    expect(tools.calculate("10*50")).toBe("500");
  });

  test("deve calcular 3+3 corretamente", () => {
    expect(tools.calculate("3+3")).toBe("6");
  });

  test("deve calcular 30/15 corretamente", () => {
    expect(tools.calculate("30/15")).toBe("2");
  });

  test("deve retornar erro para expressão inválida", () => {
    expect(tools.calculate("Fdd+5")).toBe("Erro ao calcular");
  });

  test("deve retornar uma data/hora como texto", () => {
    const result = tools.getTime();
    expect(typeof result).toBe("string");
  });
});