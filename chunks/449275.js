(n.d(t, { Av: () => u, I: () => d, hs: () => o, QO: () => c }), n(321073));
var i = n(724285),
    r = n(882035),
    a = n(855522),
    s = n(146587);
let l = n(873382).Q,
    o = (0, r.h)((e, t) => ({
        isLoading: !1,
        inProgressLocale: void 0,
        error: void 0,
        localeData: l,
        setLoadingStarted: (t) => e({ isLoading: !0, inProgressLocale: t }),
        setLoadingSucceeded: (n) => {
            let { inProgressLocale: i } = t();
            i === n && e({ isLoading: !1, inProgressLocale: void 0, error: void 0 });
        },
        setLoadingFailed: (n, i) => {
            let { inProgressLocale: r } = t();
            r === i && e({ isLoading: !1, inProgressLocale: void 0, error: n });
        },
        setLocaleData: (t) => {
            e({ localeData: t });
        },
    }));
function d(e) {
    return o.subscribe((t, n) => {
        null == n.inProgressLocale || null != t.inProgressLocale || (null == t.error && e(n.inProgressLocale));
    });
}
async function u(e) {
    let t = o.getState();
    t.setLoadingStarted(e);
    let r = [];
    (s.intl.setLocale(e),
        r.push(),
        r.push(
            (async () => {
                (await (async function () {
                    return Promise.all([
                        Promise.resolve().then(n.bind(n, 146587)),
                        n.e(643945).then(n.bind(n, 809296)),
                        n.e(227222).then(n.bind(n, 921525)),
                        n.e(682020).then(n.bind(n, 63951)),
                        n.e(78640).then(n.bind(n, 291507)),
                        n.e(56817).then(n.bind(n, 546760)),
                        n.e(536006).then(n.bind(n, 789221)),
                        n.e(453466).then(n.bind(n, 963105)),
                        n.e(527539).then(n.bind(n, 920638)),
                        Promise.resolve().then(n.bind(n, 172094)),
                        n.e(154172).then(n.bind(n, 611383)),
                        n.e(925662).then(n.bind(n, 91117)),
                        n.e(884840).then(n.bind(n, 621083)),
                        n.e(450462).then(n.bind(n, 104813)),
                        n.e(643071).then(n.bind(n, 265730)),
                        n.e(491241).then(n.bind(n, 976400)),
                        n.e(906522).then(n.bind(n, 703905)),
                        n.e(665031).then(n.bind(n, 585914)),
                        Promise.resolve().then(n.bind(n, 549652)),
                        n.e(280996).then(n.bind(n, 921231)),
                        n.e(511181).then(n.bind(n, 191580)),
                        n.e(571648).then(n.bind(n, 208643)),
                        n.e(157986).then(n.bind(n, 561529)),
                        n.e(789671).then(n.bind(n, 719578)),
                        n.e(170608).then(n.bind(n, 909939)),
                        n.e(441665).then(n.bind(n, 450840)),
                        n.e(170141).then(n.bind(n, 559084)),
                        n.e(788884).then(n.bind(n, 751935)),
                        Promise.resolve().then(n.bind(n, 467597)),
                        n.e(848583).then(n.bind(n, 230010)),
                        n.e(355747).then(n.bind(n, 901166)),
                        n.e(393398).then(n.bind(n, 680213)),
                        Promise.resolve().then(n.bind(n, 914618)),
                        Promise.resolve().then(n.bind(n, 901635)),
                        n.e(744205).then(n.bind(n, 474524)),
                        n.e(305550).then(n.bind(n, 741981)),
                        Promise.resolve().then(n.bind(n, 462792)),
                        Promise.resolve().then(n.bind(n, 170920)),
                        Promise.resolve().then(n.bind(n, 896314)),
                        n.e(693891).then(n.bind(n, 259150)),
                        n.e(17991).then(n.bind(n, 559290)),
                        n.e(99036).then(n.bind(n, 363479)),
                        n.e(168929).then(n.bind(n, 299960)),
                        n.e(824517).then(n.bind(n, 526884)),
                        Promise.resolve().then(n.bind(n, 132223)),
                        n.e(376852).then(n.bind(n, 413439)),
                        n.e(767511).then(n.bind(n, 851594)),
                        Promise.resolve().then(n.bind(n, 760754)),
                        n.e(771263).then(n.bind(n, 922434)),
                        Promise.resolve().then(n.bind(n, 528969)),
                        n.e(165982).then(n.bind(n, 813101)),
                        n.e(407321).then(n.bind(n, 51840)),
                        n.e(579306).then(n.bind(n, 122801)),
                        Promise.resolve().then(n.bind(n, 545580)),
                        n.e(262564).then(n.bind(n, 157135)),
                        n.e(678247).then(n.bind(n, 770074)),
                        n.e(142208).then(n.bind(n, 361859)),
                        n.e(493539).then(n.bind(n, 594926)),
                        n.e(698960).then(n.bind(n, 843731)),
                        Promise.resolve().then(n.bind(n, 518403)),
                        n.e(993664).then(n.bind(n, 194563)),
                        Promise.resolve().then(n.bind(n, 950250)),
                        Promise.resolve().then(n.bind(n, 167421)),
                        n.e(483500).then(n.bind(n, 949543)),
                        Promise.resolve().then(n.bind(n, 910470)),
                        Promise.resolve().then(n.bind(n, 194823)),
                        Promise.resolve().then(n.bind(n, 241409)),
                        n.e(411239).then(n.bind(n, 594266)),
                        Promise.resolve().then(n.bind(n, 995608)),
                        Promise.resolve().then(n.bind(n, 907796)),
                        n.e(868162).then(n.bind(n, 733593)),
                        n.e(382619).then(n.bind(n, 557270)),
                        n.e(968080).then(n.bind(n, 398163)),
                        n.e(996077).then(n.bind(n, 944444)),
                        Promise.resolve().then(n.bind(n, 316898)),
                        n.e(287060).then(n.bind(n, 867007)),
                        n.e(176560).then(n.bind(n, 89203)),
                        n.e(81676).then(n.bind(n, 514439)),
                        n.e(920097).then(n.bind(n, 268216)),
                        n.e(870631).then(n.bind(n, 418138)),
                        n.e(423793).then(n.bind(n, 532936)),
                        n.e(173511).then(n.bind(n, 230970)),
                        n.e(575575).then(n.bind(n, 163978)),
                        n.e(227047).then(n.bind(n, 840090)),
                        n.e(881827).then(n.bind(n, 893870)),
                        n.e(266563).then(n.bind(n, 652558)),
                        n.e(203443).then(n.bind(n, 180350)),
                        n.e(234609).then(n.bind(n, 6728)),
                        n.e(170884).then(n.bind(n, 108847)),
                        n.e(238917).then(n.bind(n, 467428)),
                        n.e(201204).then(n.bind(n, 143967)),
                        n.e(636355).then(n.bind(n, 528462)),
                        Promise.resolve().then(n.bind(n, 10155)),
                        Promise.resolve().then(n.bind(n, 803550)),
                        n.e(716834).then(n.bind(n, 75961)),
                        n.e(792443).then(n.bind(n, 114934)),
                        n.e(563822).then(n.bind(n, 248701)),
                        n.e(524860).then(n.bind(n, 631927)),
                        Promise.resolve().then(n.bind(n, 334414)),
                        n.e(62788).then(n.bind(n, 944303)),
                        n.e(530467).then(n.bind(n, 213678)),
                        n.e(638230).then(n.bind(n, 4277)),
                        n.e(784692).then(n.bind(n, 841823)),
                        n.e(483500).then(n.bind(n, 949543)),
                        n.e(643476).then(n.bind(n, 116031)),
                        n.e(191851).then(n.bind(n, 135078)),
                        n.e(24545).then(n.bind(n, 920120)),
                        n.e(876365).then(n.bind(n, 802972)),
                        Promise.resolve().then(n.bind(n, 393700)),
                        n.e(829217).then(n.bind(n, 408888)),
                        n.e(428073).then(n.bind(n, 879504)),
                        n.e(599636).then(n.bind(n, 601215)),
                        Promise.resolve().then(n.bind(n, 150532)),
                        n.e(425469).then(n.bind(n, 288652)),
                        n.e(517986).then(n.bind(n, 388217)),
                        n.e(702207).then(n.bind(n, 979330)),
                        n.e(410285).then(n.bind(n, 924732)),
                        n.e(718421).then(n.bind(n, 250804)),
                        n.e(21745).then(n.bind(n, 979784)),
                        Promise.resolve().then(n.bind(n, 630448)),
                        n.e(813499).then(n.bind(n, 791158)),
                        Promise.resolve().then(n.bind(n, 38115)),
                        n.e(141697).then(n.bind(n, 585944)),
                        n.e(509090).then(n.bind(n, 397369)),
                    ]);
                })(),
                    await (0, i.loadAllMessagesInLocale)(e));
            })(),
        ),
        a.A.setLocale(e),
        r.push(a.A.loadPromise),
        r.push(
            (async function (e) {
                {
                    let t = o.getState(),
                        i = n(873382).v[e];
                    if (null == i) return void t.setLocaleData(l);
                    let r = await i(),
                        { registerLocale: a } = n(7467);
                    (a(e, r), t.setLocaleData(r));
                }
            })(e),
        ),
        r.push((async function () {})()),
        r.push(
            (async function (e) {
                let t = n(608998).W[e];
                null != t && (await t());
                let i = [],
                    r = ("no" === e ? "nb" : e).split("-");
                for (; r.length > 0;) (i.push(r.join("-")), r.pop());
                (i.push("en-US"), n(536637).locale(i));
            })(e),
        ),
        r.push(
            (function (e) {
                let { setTags: t } = n(856383).A;
                return (t({ locale: e }), Promise.resolve());
            })(e),
        ),
        await Promise.all(r).catch((n) => t.setLoadingFailed(n, e)),
        t.setLoadingSucceeded(e));
}
function c() {
    return o((e) => e.localeData) ?? l;
}
