var i,
    r,
    a,
    s,
    l,
    o,
    d,
    u,
    c,
    _ = n(323125),
    E = n(927813),
    f = n(687718),
    A = n(146587);
let h = 30 * E.A.Millis.SECOND,
    I = 5 * E.A.Millis.MINUTE,
    p = 5 * E.A.Millis.MINUTE,
    m = (0, _.dN)(
        Object.freeze({
            FAMILY_CENTER_SETTINGS: "/family-center/settings",
            FAMILY_CENTER_MY_FAMILY: "/family-center/my-family",
        }),
        [":", "?", "@"],
    );
var g = (((i = {})[(i.PARENT = 1)] = "PARENT"), (i[(i.CHILD = 2)] = "CHILD"), i),
    T =
        (((r = {})[(r.PENDING = 1)] = "PENDING"),
        (r[(r.ACTIVE = 2)] = "ACTIVE"),
        (r[(r.INACTIVE = 3)] = "INACTIVE"),
        (r[(r.DECLINED = 4)] = "DECLINED"),
        (r[(r.EXPIRED = 5)] = "EXPIRED"),
        r),
    S =
        (((a = {})[(a.USER_ADD = 1)] = "USER_ADD"),
        (a[(a.GUILD_ADD = 2)] = "GUILD_ADD"),
        (a[(a.USER_INTERACTION = 3)] = "USER_INTERACTION"),
        (a[(a.GUILD_INTERACTION = 4)] = "GUILD_INTERACTION"),
        (a[(a.USER_CALLED = 5)] = "USER_CALLED"),
        (a[(a.TOTAL_VOICE_MINUTES = 6)] = "TOTAL_VOICE_MINUTES"),
        (a[(a.PURCHASES = 7)] = "PURCHASES"),
        (a[(a.GIFTS = 8)] = "GIFTS"),
        a),
    N =
        (((s = {}).ACTIVITY = "ACTIVITY"),
        (s.REQUESTS = "REQUESTS"),
        (s.SETTINGS = "SETTINGS"),
        (s.CONTENT_AND_SOCIAL = "CONTENT_AND_SOCIAL"),
        (s.DATA_AND_PRIVACY = "DATA_AND_PRIVACY"),
        (s.SCREEN_TIME_CONTROLS = "SCREEN_TIME_CONTROLS"),
        s),
    C =
        (((l = {})[(l.ACTIVITY = 0)] = "ACTIVITY"),
        (l[(l.REQUESTS = 1)] = "REQUESTS"),
        (l[(l.SETTINGS = 2)] = "SETTINGS"),
        (l[(l.CONTENT_AND_SOCIAL = 3)] = "CONTENT_AND_SOCIAL"),
        (l[(l.DATA_AND_PRIVACY = 4)] = "DATA_AND_PRIVACY"),
        (l[(l.SCREEN_TIME_CONTROLS = 5)] = "SCREEN_TIME_CONTROLS"),
        l),
    O = (((o = {}).SIDENAV = "SIDENAV"), (o.SETTINGS = "SETTINGS"), o),
    R = (((d = {})[(d.SIDENAV = 0)] = "SIDENAV"), (d[(d.SETTINGS = 1)] = "SETTINGS"), d),
    y =
        (((u = {})[(u.TabChange = 0)] = "TabChange"),
        (u[(u.ShowQRCodeModal = 1)] = "ShowQRCodeModal"),
        (u[(u.RevealQRCode = 2)] = "RevealQRCode"),
        (u[(u.ScanQRCodeButton = 3)] = "ScanQRCodeButton"),
        (u[(u.ScanQRCode = 4)] = "ScanQRCode"),
        (u[(u.LoadMore = 5)] = "LoadMore"),
        (u[(u.SelectTeen = 6)] = "SelectTeen"),
        (u[(u.HideQRCode = 7)] = "HideQRCode"),
        (u[(u.NufConsentGateLinkCodeError = 8)] = "NufConsentGateLinkCodeError"),
        (u[(u.ShareLink = 9)] = "ShareLink"),
        (u[(u.CopyLink = 10)] = "CopyLink"),
        u);
function L(e, t) {
    return t
        ? e
            ? A.intl.string(f.default.MEIjba)
            : A.intl.string(f.default["6T6kjM"])
        : e
          ? A.intl.string(f.default.cqIdqZ)
          : A.intl.string(f.default["85PtWu"]);
}
function b(e) {
    return e ? A.intl.string(f.default.KHROXa) : A.intl.string(f.default.nH8vlc);
}
let D = new Map([
    [
        3,
        {
            priority: 100,
            tooltipHeader: () => A.intl.string(f.default.kvTgWP),
            tooltipDescription: (e) => (e ? A.intl.string(f.default.w4wmnb) : A.intl.string(f.default.foTzbd)),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default["4T3zWT"], { count: e }),
            sectionDescription: (e) => (e ? A.intl.string(f.default.w4wmnb) : A.intl.string(f.default.foTzbd)),
            timestampFormatter: () => ({
                today: A.intl.string(f.default.fLBUx7),
                yesterday: A.intl.string(f.default.cHHgxI),
                days: f.default.qvKjp8,
            }),
        },
    ],
    [
        5,
        {
            priority: 200,
            tooltipHeader: () => A.intl.string(f.default.D7Sngz),
            tooltipDescription: (e) => (e ? A.intl.string(f.default.aiAhnQ) : A.intl.string(f.default["4ufgdz"])),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default["0GE4Ni"], { count: e }),
            sectionDescription: (e) => (e ? A.intl.string(f.default.aiAhnQ) : A.intl.string(f.default["4ufgdz"])),
            timestampFormatter: () => ({
                today: A.intl.string(f.default.IHd5cZ),
                yesterday: A.intl.string(f.default.wOsfxv),
                days: f.default.oCk8c4,
            }),
        },
    ],
    [
        1,
        {
            priority: 300,
            tooltipHeader: () => A.intl.string(f.default.kIcKAj),
            tooltipDescription: (e) => (e ? A.intl.string(f.default.BkVb1X) : A.intl.string(f.default.mpHHfa)),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default["TEvo+H"], { count: e }),
            sectionDescription: (e) => (e ? A.intl.string(f.default.BkVb1X) : A.intl.string(f.default.mpHHfa)),
            timestampFormatter: () => ({
                today: A.intl.string(f.default.JUHIYZ),
                yesterday: A.intl.string(f.default.GiswUW),
                days: f.default["fwQgE/"],
            }),
        },
    ],
    [
        2,
        {
            priority: 400,
            tooltipHeader: () => A.intl.string(f.default.uav9Bh),
            tooltipDescription: (e) => (e ? A.intl.string(f.default.LVNgTD) : A.intl.string(f.default.TA8GFt)),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default["7feG7T"], { count: e }),
            sectionDescription: (e) => (e ? A.intl.string(f.default.LVNgTD) : A.intl.string(f.default.TA8GFt)),
        },
    ],
    [
        4,
        {
            priority: 500,
            tooltipHeader: () => A.intl.string(f.default.CcrbCw),
            tooltipDescription: (e) => (e ? A.intl.string(f.default.BLgIrk) : A.intl.string(f.default.sSJauZ)),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default.rcPInc, { count: e }),
            sectionDescription: (e) => (e ? A.intl.string(f.default.BLgIrk) : A.intl.string(f.default.sSJauZ)),
        },
    ],
    [
        6,
        {
            priority: 175,
            tooltipHeader: () => A.intl.string(f.default.eo4Fxh),
            tooltipDescription: () => A.intl.string(f.default["O/AElu"]),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default.eGFWUd, { count: e }),
            sectionDescription: () => A.intl.string(f.default["O/AElu"]),
        },
    ],
    [
        7,
        {
            priority: 150,
            tooltipHeader: () => A.intl.string(f.default.NMYKsh),
            tooltipDescription: (e, t) => L(e, t),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default.FPViWL, { amount: e }),
            sectionDescription: (e, t) => L(e, t),
        },
    ],
    [
        8,
        {
            priority: 600,
            tooltipHeader: () => A.intl.string(f.default.ULUspo),
            tooltipDescription: (e, t) => b(t),
            sectionHeader: (e) => A.intl.formatToPlainString(f.default["0R6I/b"], { amount: e }),
            sectionDescription: (e, t) => b(t),
        },
    ],
]);
var v =
    (((c = {})[(c.GENERIC_ERROR = 0)] = "GENERIC_ERROR"),
    (c[(c.INELIGIBLE_FOR_FAMILY_CENTER = 1)] = "INELIGIBLE_FOR_FAMILY_CENTER"),
    (c[(c.PENDING_REQUEST_EXISTS = 2)] = "PENDING_REQUEST_EXISTS"),
    (c[(c.MAX_CONNECTIONS_REACHED = 3)] = "MAX_CONNECTIONS_REACHED"),
    (c[(c.ALREADY_CONNECTED = 4)] = "ALREADY_CONNECTED"),
    c);
n.d(
    t,
    {},
    {
        EC: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        Ef: T,
        H1: {
            0: {
                header: () => A.intl.string(f.default.nGX8Co),
                description: () => A.intl.string(f.default.Uss2dn),
                icon: 1,
            },
            2: {
                header: () => A.intl.string(f.default.tu0MRv),
                description: (e) => {
                    let { email: t } = e;
                    return null != t
                        ? A.intl.formatToPlainString(f.default.xNEkdx, { email: t })
                        : A.intl.string(f.default.Xyjnwn);
                },
                icon: 0,
            },
            4: {
                header: () => A.intl.string(f.default.kRqAlZ),
                description: () => A.intl.string(f.default.xnLm1j),
                icon: 0,
            },
            3: {
                header: (e) => {
                    let { isAdult: t } = e;
                    return t ? A.intl.string(f.default.bS5x94) : A.intl.string(f.default.MzX4RP);
                },
                description: (e) => {
                    let { isAdult: t } = e;
                    return t
                        ? A.intl.format(f.default.GKzqWi, {
                              link: "https://support.discord.com/hc/articles/14155043715735",
                          })
                        : A.intl.format(f.default["69F+eS"], {
                              link: "https://support.discord.com/hc/articles/14155060633623",
                          });
                },
                icon: 1,
            },
            1: {
                header: () => A.intl.string(f.default.W9JLJh),
                description: () =>
                    A.intl.format(f.default.On5iRI, {
                        link: "https://support.discord.com/hc/requests/new?ticket_form_id=360000029731",
                    }),
                icon: 1,
            },
        },
        MH: O,
        NV: S,
        QM: g,
        Uy: "RESTRICTED_HOURS_LAYER",
        bo: { 29e4: 1, 290002: 3, 290003: 4, 290005: 2 },
        dI: () => ({
            seconds: A.intl.string(f.default.Bqsamd),
            minutes: f.default.kX3wJg,
            hours: f.default.J18GbG,
            yesterday: A.intl.string(f.default.Ln9zMn),
            days: f.default.WRtySz,
            date: f.default.Y3ZYtM,
        }),
        fD: h,
        he: m,
        iN: R,
        jZ: (e, t) => `https://discord.com/feature/family-center/my-family/${e}/${t}`,
        lu: () => ({
            seconds: A.intl.string(f.default.CJdoee),
            minutes: f.default.InzMn3,
            hours: f.default.ErkYCI,
            yesterday: A.intl.string(f.default.GvfssA),
            days: f.default.pWig18,
            date: f.default.MP3khg,
        }),
        ly: D,
        nz: p,
        qb: y,
        tN: I,
        u9: N,
        vW: v,
        zu: C,
    },
);
