n(321073);
var i,
    r,
    a = n(852015),
    s = n(144367),
    l = n(428420),
    o = n(505816),
    d = n(453360),
    c = n(308588),
    u = n(991023),
    _ =
        (((i = {})[(i.UNSPECIFIED = 0)] = "UNSPECIFIED"),
        (i[(i.MARKETING_PAGE = 1)] = "MARKETING_PAGE"),
        (i[(i.NITRO_HOME = 2)] = "NITRO_HOME"),
        i),
    E =
        (((r = {})[(r.UNSPECIFIED = 0)] = "UNSPECIFIED"),
        (r[(r.REWARDS = 1)] = "REWARDS"),
        (r[(r.BANNER = 2)] = "BANNER"),
        (r[(r.WHATS_NEW = 3)] = "WHATS_NEW"),
        r);
class A extends o.G {
    constructor() {
        super("discord_protos.premium_marketing.v1.NitroPerkCard", [
            { no: 1, name: "header_localized", kind: "message", T: () => u.X },
            { no: 2, name: "header", kind: "scalar", T: 9 },
            { no: 3, name: "description_localized", kind: "message", T: () => u.X },
            { no: 4, name: "description", kind: "scalar", T: 9 },
            { no: 5, name: "button", kind: "message", T: () => c.$J },
            { no: 6, name: "background", kind: "message", T: () => d.i },
            { no: 7, name: "foreground", kind: "message", T: () => d.i },
            { no: 8, name: "third_party_logo", kind: "message", T: () => d.i },
            {
                no: 9,
                name: "placements",
                kind: "enum",
                repeat: 1,
                T: () => [
                    "discord_protos.premium_marketing.v1.NitroPerkCardPlacement",
                    _,
                    "NITRO_PERK_CARD_PLACEMENT_",
                ],
            },
            { no: 10, name: "position", kind: "scalar", T: 13 },
            {
                no: 11,
                name: "nitro_home_section",
                kind: "enum",
                T: () => [
                    "discord_protos.premium_marketing.v1.NitroPerkCardNitroHomeSection",
                    E,
                    "NITRO_PERK_CARD_NITRO_HOME_SECTION_",
                ],
            },
        ]);
    }
    create(e) {
        let t = { header: "", description: "", placements: [], position: 0, nitroHomeSection: 0 };
        return (
            globalThis.Object.defineProperty(t, l.$, { enumerable: !1, value: this }),
            void 0 !== e && (0, s.x)(this, t, e),
            t
        );
    }
    internalBinaryRead(e, t, n, i) {
        let r = i ?? this.create(),
            s = e.pos + t;
        for (; e.pos < s;) {
            let [t, i] = e.tag();
            switch (t) {
                case 1:
                    r.headerLocalized = u.X.internalBinaryRead(e, e.uint32(), n, r.headerLocalized);
                    break;
                case 2:
                    r.header = e.string();
                    break;
                case 3:
                    r.descriptionLocalized = u.X.internalBinaryRead(e, e.uint32(), n, r.descriptionLocalized);
                    break;
                case 4:
                    r.description = e.string();
                    break;
                case 5:
                    r.button = c.$J.internalBinaryRead(e, e.uint32(), n, r.button);
                    break;
                case 6:
                    r.background = d.i.internalBinaryRead(e, e.uint32(), n, r.background);
                    break;
                case 7:
                    r.foreground = d.i.internalBinaryRead(e, e.uint32(), n, r.foreground);
                    break;
                case 8:
                    r.thirdPartyLogo = d.i.internalBinaryRead(e, e.uint32(), n, r.thirdPartyLogo);
                    break;
                case 9:
                    if (i === a.O0.LengthDelimited)
                        for (let t = e.int32() + e.pos; e.pos < t;) r.placements.push(e.int32());
                    else r.placements.push(e.int32());
                    break;
                case 10:
                    r.position = e.uint32();
                    break;
                case 11:
                    r.nitroHomeSection = e.int32();
                    break;
                default:
                    let s = n.readUnknownField;
                    if ("throw" === s)
                        throw new globalThis.Error(`Unknown field ${t} (wire type ${i}) for ${this.typeName}`);
                    let l = e.skip(i);
                    !1 !== s && (!0 === s ? a.f$.onRead : s)(this.typeName, r, t, i, l);
            }
        }
        return r;
    }
    internalBinaryWrite(e, t, n) {
        if (
            (e.headerLocalized &&
                u.X.internalBinaryWrite(e.headerLocalized, t.tag(1, a.O0.LengthDelimited).fork(), n).join(),
            "" !== e.header && t.tag(2, a.O0.LengthDelimited).string(e.header),
            e.descriptionLocalized &&
                u.X.internalBinaryWrite(e.descriptionLocalized, t.tag(3, a.O0.LengthDelimited).fork(), n).join(),
            "" !== e.description && t.tag(4, a.O0.LengthDelimited).string(e.description),
            e.button && c.$J.internalBinaryWrite(e.button, t.tag(5, a.O0.LengthDelimited).fork(), n).join(),
            e.background && d.i.internalBinaryWrite(e.background, t.tag(6, a.O0.LengthDelimited).fork(), n).join(),
            e.foreground && d.i.internalBinaryWrite(e.foreground, t.tag(7, a.O0.LengthDelimited).fork(), n).join(),
            e.thirdPartyLogo &&
                d.i.internalBinaryWrite(e.thirdPartyLogo, t.tag(8, a.O0.LengthDelimited).fork(), n).join(),
            e.placements.length)
        ) {
            t.tag(9, a.O0.LengthDelimited).fork();
            for (let n = 0; n < e.placements.length; n++) t.int32(e.placements[n]);
            t.join();
        }
        (0 !== e.position && t.tag(10, a.O0.Varint).uint32(e.position),
            0 !== e.nitroHomeSection && t.tag(11, a.O0.Varint).int32(e.nitroHomeSection));
        let i = n.writeUnknownFields;
        return (!1 !== i && (!0 == i ? a.f$.onWrite : i)(this.typeName, e, t), t);
    }
}
let f = new A();
n.d(t, {}, { Un: _, Vb: E, p2: f });
