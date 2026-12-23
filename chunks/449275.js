(n.d(t, { Av: () => u, I: () => d, hs: () => o, QO: () => c }), n(321073));
var i = n(759737),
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
                        n.e(869387).then(n.bind(n, 501510)),
                        n.e(176144).then(n.bind(n, 993171)),
                        n.e(254292).then(n.bind(n, 999935)),
                        n.e(534754).then(n.bind(n, 475577)),
                        n.e(494858).then(n.bind(n, 129809)),
                        n.e(330259).then(n.bind(n, 593182)),
                        n.e(302256).then(n.bind(n, 757363)),
                        n.e(782588).then(n.bind(n, 774775)),
                        n.e(963481).then(n.bind(n, 64064)),
                        Promise.resolve().then(n.bind(n, 464848)),
                        n.e(190790).then(n.bind(n, 765925)),
                        n.e(213520).then(n.bind(n, 571859)),
                        n.e(245190).then(n.bind(n, 724773)),
                        n.e(615772).then(n.bind(n, 681623)),
                        n.e(436133).then(n.bind(n, 600708)),
                        n.e(324151).then(n.bind(n, 791530)),
                        n.e(998492).then(n.bind(n, 930135)),
                        n.e(338909).then(n.bind(n, 589228)),
                        Promise.resolve().then(n.bind(n, 330446)),
                        n.e(934794).then(n.bind(n, 708881)),
                        n.e(850947).then(n.bind(n, 616014)),
                        n.e(990350).then(n.bind(n, 699997)),
                        n.e(181340).then(n.bind(n, 79703)),
                        n.e(710254).then(n.bind(n, 826968)),
                        n.e(137270).then(n.bind(n, 950869)),
                        n.e(10895).then(n.bind(n, 806738)),
                        n.e(165879).then(n.bind(n, 183978)),
                        n.e(278174).then(n.bind(n, 743149)),
                        Promise.resolve().then(n.bind(n, 984951)),
                        n.e(602016).then(n.bind(n, 953891)),
                        n.e(922297).then(n.bind(n, 48096)),
                        n.e(636436).then(n.bind(n, 349311)),
                        Promise.resolve().then(n.bind(n, 44524)),
                        Promise.resolve().then(n.bind(n, 359330)),
                        n.e(140019).then(n.bind(n, 843454)),
                        n.e(880718).then(n.bind(n, 142365)),
                        n.e(474940).then(n.bind(n, 704951)),
                        Promise.resolve().then(n.bind(n, 378450)),
                        Promise.resolve().then(n.bind(n, 990506)),
                        Promise.resolve().then(n.bind(n, 240964)),
                        n.e(382661).then(n.bind(n, 805668)),
                        n.e(833589).then(n.bind(n, 942484)),
                        n.e(889438).then(n.bind(n, 535085)),
                        n.e(599411).then(n.bind(n, 494206)),
                        n.e(155971).then(n.bind(n, 84302)),
                        Promise.resolve().then(n.bind(n, 106537)),
                        n.e(815330).then(n.bind(n, 842361)),
                        n.e(927609).then(n.bind(n, 720672)),
                        Promise.resolve().then(n.bind(n, 588484)),
                        n.e(54377).then(n.bind(n, 199760)),
                        Promise.resolve().then(n.bind(n, 177451)),
                        n.e(465928).then(n.bind(n, 887995)),
                        n.e(37599).then(n.bind(n, 348642)),
                        n.e(569940).then(n.bind(n, 88895)),
                        Promise.resolve().then(n.bind(n, 667978)),
                        n.e(339918).then(n.bind(n, 557277)),
                        n.e(221757).then(n.bind(n, 492812)),
                        n.e(815230).then(n.bind(n, 412877)),
                        n.e(782425).then(n.bind(n, 495616)),
                        n.e(395406).then(n.bind(n, 586141)),
                        Promise.resolve().then(n.bind(n, 963545)),
                        n.e(382062).then(n.bind(n, 979517)),
                        Promise.resolve().then(n.bind(n, 428012)),
                        Promise.resolve().then(n.bind(n, 230991)),
                        n.e(985322).then(n.bind(n, 72241)),
                        Promise.resolve().then(n.bind(n, 923040)),
                        Promise.resolve().then(n.bind(n, 742097)),
                        Promise.resolve().then(n.bind(n, 276375)),
                        n.e(149661).then(n.bind(n, 76460)),
                        Promise.resolve().then(n.bind(n, 110322)),
                        Promise.resolve().then(n.bind(n, 321194)),
                        n.e(739840).then(n.bind(n, 97411)),
                        n.e(644193).then(n.bind(n, 324792)),
                        n.e(954310).then(n.bind(n, 173285)),
                        n.e(321243).then(n.bind(n, 336278)),
                        Promise.resolve().then(n.bind(n, 82740)),
                        n.e(1078).then(n.bind(n, 792277)),
                        n.e(923934).then(n.bind(n, 307053)),
                        n.e(699870).then(n.bind(n, 639341)),
                        n.e(164519).then(n.bind(n, 612698)),
                        n.e(450721).then(n.bind(n, 141752)),
                        n.e(969743).then(n.bind(n, 517266)),
                        n.e(858161).then(n.bind(n, 492808)),
                        n.e(375441).then(n.bind(n, 673512)),
                        n.e(999477).then(n.bind(n, 682644)),
                        n.e(46417).then(n.bind(n, 390312)),
                        n.e(952929).then(n.bind(n, 465784)),
                        n.e(155201).then(n.bind(n, 220120)),
                        n.e(721439).then(n.bind(n, 105442)),
                        n.e(881930).then(n.bind(n, 971025)),
                        n.e(510251).then(n.bind(n, 351078)),
                        n.e(16034).then(n.bind(n, 339385)),
                        n.e(256001).then(n.bind(n, 807960)),
                        Promise.resolve().then(n.bind(n, 910665)),
                        Promise.resolve().then(n.bind(n, 756700)),
                        n.e(142512).then(n.bind(n, 433139)),
                        n.e(646889).then(n.bind(n, 293008)),
                        n.e(581292).then(n.bind(n, 307687)),
                        n.e(162086).then(n.bind(n, 491269)),
                        Promise.resolve().then(n.bind(n, 215380)),
                        n.e(187086).then(n.bind(n, 387933)),
                        n.e(335189).then(n.bind(n, 658612)),
                        n.e(829916).then(n.bind(n, 68311)),
                        n.e(622962).then(n.bind(n, 970953)),
                        n.e(985322).then(n.bind(n, 72241)),
                        n.e(48986).then(n.bind(n, 458721)),
                        n.e(515497).then(n.bind(n, 48528)),
                        n.e(548247).then(n.bind(n, 13066)),
                        n.e(886191).then(n.bind(n, 685874)),
                        Promise.resolve().then(n.bind(n, 974418)),
                        n.e(176391).then(n.bind(n, 331514)),
                        n.e(723303).then(n.bind(n, 364506)),
                        n.e(352378).then(n.bind(n, 149889)),
                        Promise.resolve().then(n.bind(n, 879390)),
                        n.e(201731).then(n.bind(n, 51854)),
                        n.e(872576).then(n.bind(n, 497731)),
                        n.e(363237).then(n.bind(n, 425220)),
                        n.e(178443).then(n.bind(n, 989958)),
                        n.e(9991).then(n.bind(n, 299194)),
                        n.e(629495).then(n.bind(n, 902698)),
                        Promise.resolve().then(n.bind(n, 664490)),
                        n.e(924509).then(n.bind(n, 872940)),
                        Promise.resolve().then(n.bind(n, 517273)),
                        n.e(846247).then(n.bind(n, 836442)),
                        n.e(272352).then(n.bind(n, 232035)),
                        n.e(278005).then(n.bind(n, 847444)),
                        n.e(254253).then(n.bind(n, 82492)),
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
                        { registerLocale: a } = n(740818);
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
