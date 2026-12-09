var i,
    r,
    a,
    s,
    l,
    o,
    d,
    c,
    u,
    _,
    E,
    A,
    f,
    h,
    I,
    p,
    m = n(626584),
    g = n(927813),
    T =
        (((i = {})[(i.SECONDS_30 = 30 * g.A.Millis.SECOND)] = "SECONDS_30"),
        (i[(i.MINUTES_1 = g.A.Millis.MINUTE)] = "MINUTES_1"),
        (i[(i.MINUTES_2 = 2 * g.A.Millis.MINUTE)] = "MINUTES_2"),
        i),
    S = (((r = {}).DECOUPLED = "decoupled"), (r.STREAMER = "streamer"), (r.VOICE = "voice"), r),
    N = (((a = {})[(a.Error = 0)] = "Error"), (a[(a.Disabled = 1)] = "Disabled"), (a[(a.Enabled = 2)] = "Enabled"), a);
let C = 6 * g.A.Millis.SECOND,
    O = g.A.Millis.MINUTE,
    R = new m.A("Clips"),
    y = 60 * g.A.Millis.SECOND;
g.A.Millis.DAY;
var L = (((s = {}).ALL = "all"), (s.AUTO = "auto"), (s.MANUAL = "manual"), s);
let b = g.A.Millis.HOUR,
    D = g.A.Millis.WEEK,
    v = 20 * g.A.Millis.SECOND;
var P =
        (((l = {}).ALL = ":all"),
        (l.APPLICATION = ":application"),
        (l.VOICE = ":voice"),
        (l.SOUNDBOARD = ":soundboard"),
        l),
    M =
        (((o = {}).MANUAL = "manual"),
        (o.DISTRIBUTED = "distributed"),
        (o.SHOUTING = "shouting"),
        (o.LAUGHTER = "laughter"),
        (o.GAME_EVENT = "game_event"),
        (o.SPEAKING = "speaking"),
        (o.SOUNDBOARD = "soundboard"),
        o),
    U =
        (((d = {})[(d.LAUGHTER = 1)] = "LAUGHTER"),
        (d[(d.SHOUTING = 2)] = "SHOUTING"),
        (d[(d.GAME_EVENTS = 4)] = "GAME_EVENTS"),
        d),
    w =
        (((c = {}).UNKNOWN = "unknown"),
        (c.BELOW_MINIMUM = "below_minimum"),
        (c.MEETS_MINIMUM = "meets_minimum"),
        (c.MEETS_AUTO_ENABLE = "meets_auto_enable"),
        c),
    G = (((u = {}).UNSET = "unset"), (u.DEFAULT = "default"), (u.USER = "user"), u),
    x =
        (((_ = {}).MAX_CONCURRENT_SAVES = "max_concurrent_saves"),
        (_.NO_ELIGIBLE_SOURCE = "no_eligible_source"),
        (_.MODULE_NOT_LOADED = "module_not_loaded"),
        (_.BUFFER_WARMING_UP = "buffer_warming_up"),
        (_.BRIDGE_SHUTDOWN = "bridge_shutdown"),
        (_.RECORDING_NOT_READY = "recording_not_ready"),
        (_.INSUFFICIENT_DISK_SPACE = "insufficient_disk_space"),
        _),
    k = (((E = {}).ORIGINAL = "original"), (E.PORTRAIT_9_16 = "9:16"), (E.LANDSCAPE_16_9 = "16:9"), E);
function F(e) {
    switch (e) {
        case "9:16":
            return 9 / 16;
        case "16:9":
            return 16 / 9;
        default:
            return null;
    }
}
var B = (((A = {}).TEXT = "text"), (A.IMAGE = "image"), A),
    V = (((f = {}).NONE = "none"), (f.SMALL = "small"), (f.MEDIUM = "medium"), (f.LARGE = "large"), f),
    H = (((h = {}).NONE = "none"), (h.SMALL = "small"), (h.MEDIUM = "medium"), (h.LARGE = "large"), h),
    j = (((I = {}).CLIP = "clip"), (I.SCREENSHOT = "screenshot"), (I.VOICE_CLIP = "voice_clip"), I),
    W =
        (((p = {}).UNCLASSIFIED = "unclassified"),
        (p.KILL = "kill"),
        (p.MULTIKILL = "multikill"),
        (p.DEATH = "death"),
        (p.ASSIST = "assist"),
        (p.ITEM = "item"),
        (p.VICTORY = "victory"),
        (p.DEFEAT = "defeat"),
        (p.LEVEL_UP = "level_up"),
        (p.TREASURE = "treasure"),
        (p.OBJECTIVE_KILL = "objective_kill"),
        p);
n.d(
    t,
    {},
    {
        $D: G,
        $c: D,
        A_: "killIds",
        CN: 0x3c0000000,
        DX: 40 / 608,
        EC: { none: 0, small: 0.02, medium: 0.05, large: 0.1 },
        EF: L,
        Ew: function (e) {
            let t = (((15 * Math.round(e / 15)) % 360) + 360) % 360;
            return t > 180 ? t - 360 : t;
        },
        Fv: S,
        G$: ["png", "jpg", "jpeg", "webp"],
        GU: R,
        Gy: M,
        HR: b,
        Hz: H,
        I4: "clip-share-watermark",
        LX: T,
        Me: B,
        Mu: "clips_player",
        P4: N,
        QK: { fontSize: 0.06, color: "#FFFFFF", strokeWidth: "none", strokeColor: "#000000" },
        QY: F,
        Qh: 0.21875,
        Qw: function (e, t) {
            return Math.max(0.02, Math.min(0.35, (0.5 * e) / t));
        },
        RC: x,
        SC: ".autoclip-cache",
        UY: V,
        Vi: C,
        Yb: [1, 3, 7, 14, 30],
        Yj: 213 / 1080,
        _1: function (e) {
            if (e?.bounds != null) return e.bounds;
            let t = F(e?.preset);
            return null != t ? { aspectRatio: t } : null;
        },
        _9: ["image/png", "image/jpeg", "image/webp"],
        _S: { x: 0.5, y: 0.5 },
        b1: 24 / 1080,
        cF: 0x40000000,
        cM: (e) => `Clip - ${new Date(e).toLocaleString()}`,
        f0: v,
        fz: O,
        gC: P,
        k9: w,
        mO: { none: 0, small: 1 / 16, medium: 1 / 8, large: 0.25 },
        mY: { text: "#D53FAE", image: "#3F7FD5" },
        nQ: j,
        nm: "clips-gallery",
        pZ: U,
        pk: "#000000",
        qc: 0xc0000000,
        rD: 2097152,
        rb: W,
        sL: 0x2000000,
        ut: y,
        w6: "image/webp",
        xv: "#00000024",
        yC: 0x280000000,
        yz: k,
    },
);
