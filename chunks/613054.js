n(321073);
var i = n(852015),
    r = n(144367),
    a = n(428420),
    s = n(505816),
    l = n(85042),
    o = n(308588),
    d = n(991023),
    u = n(453360);
class c extends s.G {
    constructor() {
        super("discord_protos.premium_marketing.v1.AnnouncementModalTwoPanel", [
            { no: 1, name: "asset", kind: "message", T: () => u.i },
            { no: 2, name: "title_localized", kind: "message", T: () => d.X },
            { no: 3, name: "body_localized", kind: "message", T: () => d.X },
            { no: 4, name: "legalese_localized", kind: "message", T: () => d.X },
            { no: 5, name: "terms_url", kind: "scalar", T: 9 },
            { no: 6, name: "button", kind: "message", T: () => o.$J },
            { no: 7, name: "perk_title_localized", kind: "message", T: () => d.X },
            { no: 8, name: "perk_cards", kind: "message", repeat: 1, T: () => l.pK },
            { no: 9, name: "title", kind: "scalar", T: 9 },
            { no: 10, name: "body", kind: "scalar", T: 9 },
            { no: 11, name: "legalese", kind: "scalar", T: 9 },
            { no: 12, name: "perk_title", kind: "scalar", T: 9 },
        ]);
    }
    create(e) {
        let t = { termsUrl: "", perkCards: [], title: "", body: "", legalese: "", perkTitle: "" };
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
                    a.asset = u.i.internalBinaryRead(e, e.uint32(), n, a.asset);
                    break;
                case 2:
                    a.titleLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.titleLocalized);
                    break;
                case 3:
                    a.bodyLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.bodyLocalized);
                    break;
                case 4:
                    a.legaleseLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.legaleseLocalized);
                    break;
                case 5:
                    a.termsUrl = e.string();
                    break;
                case 6:
                    a.button = o.$J.internalBinaryRead(e, e.uint32(), n, a.button);
                    break;
                case 7:
                    a.perkTitleLocalized = d.X.internalBinaryRead(e, e.uint32(), n, a.perkTitleLocalized);
                    break;
                case 8:
                    a.perkCards.push(l.pK.internalBinaryRead(e, e.uint32(), n));
                    break;
                case 9:
                    a.title = e.string();
                    break;
                case 10:
                    a.body = e.string();
                    break;
                case 11:
                    a.legalese = e.string();
                    break;
                case 12:
                    a.perkTitle = e.string();
                    break;
                default:
                    let s = n.readUnknownField;
                    if ("throw" === s)
                        throw new globalThis.Error(`Unknown field ${t} (wire type ${r}) for ${this.typeName}`);
                    let c = e.skip(r);
                    !1 !== s && (!0 === s ? i.f$.onRead : s)(this.typeName, a, t, r, c);
            }
        }
        return a;
    }
    internalBinaryWrite(e, t, n) {
        (e.asset && u.i.internalBinaryWrite(e.asset, t.tag(1, i.O0.LengthDelimited).fork(), n).join(),
            e.titleLocalized &&
                d.X.internalBinaryWrite(e.titleLocalized, t.tag(2, i.O0.LengthDelimited).fork(), n).join(),
            e.bodyLocalized &&
                d.X.internalBinaryWrite(e.bodyLocalized, t.tag(3, i.O0.LengthDelimited).fork(), n).join(),
            e.legaleseLocalized &&
                d.X.internalBinaryWrite(e.legaleseLocalized, t.tag(4, i.O0.LengthDelimited).fork(), n).join(),
            "" !== e.termsUrl && t.tag(5, i.O0.LengthDelimited).string(e.termsUrl),
            e.button && o.$J.internalBinaryWrite(e.button, t.tag(6, i.O0.LengthDelimited).fork(), n).join(),
            e.perkTitleLocalized &&
                d.X.internalBinaryWrite(e.perkTitleLocalized, t.tag(7, i.O0.LengthDelimited).fork(), n).join());
        for (let r = 0; r < e.perkCards.length; r++)
            l.pK.internalBinaryWrite(e.perkCards[r], t.tag(8, i.O0.LengthDelimited).fork(), n).join();
        ("" !== e.title && t.tag(9, i.O0.LengthDelimited).string(e.title),
            "" !== e.body && t.tag(10, i.O0.LengthDelimited).string(e.body),
            "" !== e.legalese && t.tag(11, i.O0.LengthDelimited).string(e.legalese),
            "" !== e.perkTitle && t.tag(12, i.O0.LengthDelimited).string(e.perkTitle));
        let r = n.writeUnknownFields;
        return (!1 !== r && (!0 == r ? i.f$.onWrite : r)(this.typeName, e, t), t);
    }
}
let _ = new c();
n.d(t, {}, { J: _ });
