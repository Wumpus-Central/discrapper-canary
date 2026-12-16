n(321073);
var i = n(852015),
    r = n(144367),
    a = n(428420),
    s = n(505816),
    l = n(308588),
    o = n(85042),
    d = n(991023),
    c = n(453360);
class u extends s.G {
    constructor() {
        super("discord_protos.premium_marketing.v1.AnnouncementModalVideoLed", [
            { no: 1, name: "asset", kind: "message", T: () => c.i },
            { no: 2, name: "title_localized", kind: "message", T: () => d.X },
            { no: 3, name: "body_localized", kind: "message", T: () => d.X },
            { no: 4, name: "perk_cards", kind: "message", repeat: 1, T: () => o.kx },
            { no: 5, name: "button", kind: "message", T: () => l.$J },
            { no: 6, name: "legalese_localized", kind: "message", T: () => d.X },
            { no: 7, name: "terms_url", kind: "scalar", T: 9 },
            { no: 8, name: "title", kind: "scalar", T: 9 },
            { no: 9, name: "body", kind: "scalar", T: 9 },
            { no: 10, name: "legalese", kind: "scalar", T: 9 },
        ]);
    }
    create(e) {
        let t = { perkCards: [], termsUrl: "", title: "", body: "", legalese: "" };
        return (
            globalThis.Object.defineProperty(t, a.$, { enumerable: !1, value: this }),
            void 0 !== e && (0, r.x)(this, t, e),
            t
        );
    }
    internalBinaryRead(e, t, n, r) {
        let a = r ?? this.create(),
            s = e.pos + t;
        for (; e.pos < s;) {
            let [t, r] = e.tag();
            switch (t) {
                case 1:
                    a.asset = c.i.internalBinaryRead(e, e.uint32(), n, a.asset);
                    break;
                case 2:
                    a.titleLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.titleLocalized);
                    break;
                case 3:
                    a.bodyLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.bodyLocalized);
                    break;
                case 4:
                    a.perkCards.push(o.kx.internalBinaryRead(e, e.uint32(), n));
                    break;
                case 5:
                    a.button = l.$J.internalBinaryRead(e, e.uint32(), n, a.button);
                    break;
                case 6:
                    a.legaleseLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.legaleseLocalized);
                    break;
                case 7:
                    a.termsUrl = e.string();
                    break;
                case 8:
                    a.title = e.string();
                    break;
                case 9:
                    a.body = e.string();
                    break;
                case 10:
                    a.legalese = e.string();
                    break;
                default:
                    let s = n.readUnknownField;
                    if ("throw" === s)
                        throw new globalThis.Error(`Unknown field ${t} (wire type ${r}) for ${this.typeName}`);
                    let u = e.skip(r);
                    !1 !== s && (!0 === s ? i.f$.onRead : s)(this.typeName, a, t, r, u);
            }
        }
        return a;
    }
    internalBinaryWrite(e, t, n) {
        (e.asset && c.i.internalBinaryWrite(e.asset, t.tag(1, i.O0.LengthDelimited).fork(), n).join(),
            e.titleLocalized &&
                d.X.internalBinaryWrite(e.titleLocalized, t.tag(2, i.O0.LengthDelimited).fork(), n).join(),
            e.bodyLocalized &&
                d.X.internalBinaryWrite(e.bodyLocalized, t.tag(3, i.O0.LengthDelimited).fork(), n).join());
        for (let r = 0; r < e.perkCards.length; r++)
            o.kx.internalBinaryWrite(e.perkCards[r], t.tag(4, i.O0.LengthDelimited).fork(), n).join();
        (e.button && l.$J.internalBinaryWrite(e.button, t.tag(5, i.O0.LengthDelimited).fork(), n).join(),
            e.legaleseLocalized &&
                d.X.internalBinaryWrite(e.legaleseLocalized, t.tag(6, i.O0.LengthDelimited).fork(), n).join(),
            "" !== e.termsUrl && t.tag(7, i.O0.LengthDelimited).string(e.termsUrl),
            "" !== e.title && t.tag(8, i.O0.LengthDelimited).string(e.title),
            "" !== e.body && t.tag(9, i.O0.LengthDelimited).string(e.body),
            "" !== e.legalese && t.tag(10, i.O0.LengthDelimited).string(e.legalese));
        let r = n.writeUnknownFields;
        return (!1 !== r && (!0 == r ? i.f$.onWrite : r)(this.typeName, e, t), t);
    }
}
let _ = new u();
n.d(t, {}, { R: _ });
