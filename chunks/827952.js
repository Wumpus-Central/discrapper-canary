var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
Object.defineProperty(t, "__esModule", { value: !0 });
let i = n(r(67326));
class a extends i.default {
    patternBetween() {
        return /^\s*(to|-|\u2013|until|through|till)\s*$/i;
    }
}
t.default = a;
