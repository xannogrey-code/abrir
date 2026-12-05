const test = require("node:test");
const assert = require("node:assert");
const { enlaceObsidian } = require("./abrir.js");
const O = "obsidian://open?vault=Cerebro&file=";
test("tildes", () => assert.equal(enlaceObsidian("#%C3%81reas/Renovaciones"), O + "%C3%81reas%2FRenovaciones"));
test("sin codificar", () => assert.equal(enlaceObsidian("#Áreas/Renovaciones"), O + "%C3%81reas%2FRenovaciones"));
test("espacios", () => assert.equal(
  enlaceObsidian("#Diario/Trabajo/2026-09-08%200000%20BOD%20175%20-%20vacantes%20de%20Defensa"),
  O + "Diario%2FTrabajo%2F2026-09-08%200000%20BOD%20175%20-%20vacantes%20de%20Defensa"));
test("almohadilla", () => assert.equal(enlaceObsidian("#Notas/C%23%20y%20m%C3%A1s"), O + "Notas%2FC%23%20y%20m%C3%A1s"));
test("% suelto", () => assert.equal(enlaceObsidian("#50%"), O + "50%25"));
test("vacío", () => { assert.equal(enlaceObsidian(""), null); assert.equal(enlaceObsidian("#"), null);
                      assert.equal(enlaceObsidian("#%20"), null); });
