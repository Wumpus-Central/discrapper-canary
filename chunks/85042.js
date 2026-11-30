var i,
    r = n(852015),
    a = n(144367),
    s = n(428420),
    l = n(505816),
    o = n(991023),
    d = n(453360),
    c =
        (((i = {})[(i.UNSPECIFIED = 0)] = "UNSPECIFIED"),
        (i[(i.NITRO_WHEEL = 1)] = "NITRO_WHEEL"),
        (i[(i.XBOX = 2)] = "XBOX"),
        (i[(i.GAME_CONTROLLER = 3)] = "GAME_CONTROLLER"),
        (i[(i.ORBS = 4)] = "ORBS"),
        (i[(i.SHOP = 5)] = "SHOP"),
        (i[(i.GIFT = 6)] = "GIFT"),
        (i[(i.BOOST_GEM = 7)] = "BOOST_GEM"),
        (i[(i.REACTION = 8)] = "REACTION"),
        (i[(i.STICKER = 9)] = "STICKER"),
        (i[(i.UPLOAD = 10)] = "UPLOAD"),
        (i[(i.PAINT_PALETTE = 11)] = "PAINT_PALETTE"),
        (i[(i.SCREEN_STREAM = 12)] = "SCREEN_STREAM"),
        (i[(i.SOUNDBOARD = 13)] = "SOUNDBOARD"),
        (i[(i.SPARKLES = 14)] = "SPARKLES"),
        i);
class u extends l.G {
    constructor() {
        super("discord_protos.premium_marketing.v1.AnnouncementModalPerkCard", [
            { no: 1, name: "asset", kind: "message", T: () => d.i },
            { no: 2, name: "title_localized", kind: "message", T: () => o.X },
            { no: 3, name: "body_localized", kind: "message", T: () => o.X },
            { no: 4, name: "title", kind: "scalar", T: 9 },
            { no: 5, name: "body", kind: "scalar", T: 9 },
        ]);
    }
    create(e) {
        let t = { title: "", body: "" };
        return (
            globalThis.Object.defineProperty(t, s.$, { enumerable: !1, value: this }),
            void 0 !== e && (0, a.x)(this, t, e),
            t
        );
    }
    internalBinaryRead(e, t, n, i) {
        let a = i ?? this.create(),
            s = e.pos + t;
        for (; e.pos < s;) {
            let [t, i] = e.tag();
            switch (t) {
                case 1:
                    a.asset = d.i.internalBinaryRead(e, e.uint32(), n, a.asset);
                    break;
                case 2:
                    a.titleLocalized = o.X.internalBinaryRead(e, e.uint32(), n, a.titleLocalized);
                    break;
                case 3:
                    a.bodyLocalized = o.X.internalBinaryRead(e, e.uint32(), n, a.bodyLocalized);
                    break;
                case 4:
                    a.title = e.string();
                    break;
                case 5:
                    a.body = e.string();
                    break;
                default:
                    let s = n.readUnknownField;
                    if ("throw" === s)
                        throw new globalThis.Error(`Unknown field ${t} (wire type ${i}) for ${this.typeName}`);
                    let l = e.skip(i);
                    !1 !== s && (!0 === s ? r.f$.onRead : s)(this.typeName, a, t, i, l);
            }
        }
        return a;
    }
    internalBinaryWrite(e, t, n) {
        (e.asset && d.i.internalBinaryWrite(e.asset, t.tag(1, r.O0.LengthDelimited).fork(), n).join(),
            e.titleLocalized &&
                o.X.internalBinaryWrite(e.titleLocalized, t.tag(2, r.O0.LengthDelimited).fork(), n).join(),
            e.bodyLocalized &&
                o.X.internalBinaryWrite(e.bodyLocalized, t.tag(3, r.O0.LengthDelimited).fork(), n).join(),
            "" !== e.title && t.tag(4, r.O0.LengthDelimited).string(e.title),
            "" !== e.body && t.tag(5, r.O0.LengthDelimited).string(e.body));
        let i = n.writeUnknownFields;
        return (!1 !== i && (!0 == i ? r.f$.onWrite : i)(this.typeName, e, t), t);
    }
}
let _ = new u();
class E extends l.G {
    constructor() {
        super("discord_protos.premium_marketing.v1.AnnouncementModalIconPerkCard", [
            {
                no: 6,
                name: "icon",
                kind: "enum",
                T: () => [
                    "discord_protos.premium_marketing.v1.AnnouncementModalPerkIcon",
                    c,
                    "ANNOUNCEMENT_MODAL_PERK_ICON_",
                ],
            },
            { no: 2, name: "title_localized", kind: "message", T: () => o.X },
            { no: 3, name: "body_localized", kind: "message", T: () => o.X },
            { no: 4, name: "title", kind: "scalar", T: 9 },
            { no: 5, name: "body", kind: "scalar", T: 9 },
        ]);
    }
    create(e) {
        let t = { icon: 0, title: "", body: "" };
        return (
            globalThis.Object.defineProperty(t, s.$, { enumerable: !1, value: this }),
            void 0 !== e && (0, a.x)(this, t, e),
            t
        );
    }
    internalBinaryRead(e, t, n, i) {
        let a = i ?? this.create(),
            s = e.pos + t;
        for (; e.pos < s;) {
            let [t, i] = e.tag();
            switch (t) {
                case 6:
                    a.icon = e.int32();
                    break;
                case 2:
                    a.titleLocalized = o.X.internalBinaryRead(e, e.uint32(), n, a.titleLocalized);
                    break;
                case 3:
                    a.bodyLocalized = o.X.internalBinaryRead(e, e.uint32(), n, a.bodyLocalized);
                    break;
                case 4:
                    a.title = e.string();
                    break;
                case 5:
                    a.body = e.string();
                    break;
                default:
                    let s = n.readUnknownField;
                    if ("throw" === s)
                        throw new globalThis.Error(`Unknown field ${t} (wire type ${i}) for ${this.typeName}`);
                    let l = e.skip(i);
                    !1 !== s && (!0 === s ? r.f$.onRead : s)(this.typeName, a, t, i, l);
            }
        }
        return a;
    }
    internalBinaryWrite(e, t, n) {
        (0 !== e.icon && t.tag(6, r.O0.Varint).int32(e.icon),
            e.titleLocalized &&
                o.X.internalBinaryWrite(e.titleLocalized, t.tag(2, r.O0.LengthDelimited).fork(), n).join(),
            e.bodyLocalized &&
                o.X.internalBinaryWrite(e.bodyLocalized, t.tag(3, r.O0.LengthDelimited).fork(), n).join(),
            "" !== e.title && t.tag(4, r.O0.LengthDelimited).string(e.title),
            "" !== e.body && t.tag(5, r.O0.LengthDelimited).string(e.body));
        let i = n.writeUnknownFields;
        return (!1 !== i && (!0 == i ? r.f$.onWrite : i)(this.typeName, e, t), t);
    }
}
let A = new E();
n.d(t, {}, { M8: c, kx: A, pK: _ });
