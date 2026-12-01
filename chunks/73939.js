var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
Object.defineProperty(t, "__esModule", { value: !0 });
let i = n(r(92784));
class a extends i.default {
    patternBetween() {
        return RegExp("^\\s*(om|na|voor|in de|,|-)?\\s*$");
    }
}
t.default = a;
