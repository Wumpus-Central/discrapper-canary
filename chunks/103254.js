a.d(t, { D: () => n3 });
var r,
    i = a(477900),
    n = a(858899),
    s = a(361158),
    c = a(267102),
    d = a(531685),
    l = a(203982),
    o = a(796104),
    u = a(719718),
    h = a(527926),
    f = a(617390),
    b = a(338803),
    p = a(582128),
    _ = a(503698),
    m = a.n(_),
    x = a(337836),
    g = a(855986),
    A = a(765178),
    v = a(140735),
    w = a(821609),
    I = a(789645),
    E = a(373955),
    j = a(503235),
    S = a(847011),
    C = a(201779);
a(321073);
let N =
        "https://cdn.discordapp.com/assets/content/05e7df987cb6150a2d6cbfe4aca2cdacfb4188166f8ff9bbde7421afcd85b382.mp3",
    T =
        "https://cdn.discordapp.com/assets/content/7b28adce16a979de5d4f6b8331dfedca2806d1b0b15f694b7a196db7f624918c.mp3",
    R =
        "https://cdn.discordapp.com/assets/content/7ff087600e0a6a745646ef51b33c7e4b77ae940e4d6335769c630c356cb8c378.mp3",
    O =
        "https://cdn.discordapp.com/assets/content/aada5b40828140b41a56df82e81783cd43fd60e30ac1eb3c9f93a087b95dcf03.mp3",
    M =
        "https://cdn.discordapp.com/assets/content/04536b9e5b26d0b6e85116ce546b7d5ba97da31e7de7a1e02da262bcd5249bb0.mp3",
    y =
        "https://cdn.discordapp.com/assets/content/82d771ff521a99ea8e26239d2f2e48ae847e39575bc5bce396739b430b8a6fda.mp3",
    L = [N, T, R, O, M, y];
function k(e) {
    return e !== C.gr.HOME && null == (0, C.UG)(e).statsScreen;
}
function D(e) {
    return null != (0, C.UG)(e).statsScreen;
}
var P = a(127639),
    U = a(287809),
    G = a(474090),
    H = a(817379);
function F() {
    return (0, g.yK)([u.A, U.default], () => {
        let { selectedCharacterTraits: e, stats: t, character: a } = u.A,
            r = (0, G.ki)(U.default.getCurrentUser());
        return Object.values(P.V).filter((i) => {
            let n = e[i];
            return null != n && (0, H.tS)(i, n, { stats: t, hasNitro: r, savedCharacter: a });
        });
    });
}
var K = a(765548),
    B = a(775602),
    V = a(1437),
    z = a(517846),
    W = a(73153),
    q = a(669700),
    Y = a(964486),
    X = a(920495),
    Z = a(407905),
    Q = a(532294),
    J = a(739187);
function $(e) {
    let t = (0, j.Cz)(e);
    null != t && ((0, J.V)(), (0, n.P0)({ text: t, variant: "critical" }));
}
function ee(e) {
    let { isMuted: t, volume: a } = (0, g.cf)([u.A], () => ({ isMuted: u.A.isMuted, volume: u.A.volume })),
        r = p.useRef(null);
    return (
        p.useEffect(() => {
            r.current = new Audio(e);
        }, [e]),
        p.useEffect(() => {
            null != r.current && ((r.current.muted = t), (r.current.volume = a));
        }, [t, a]),
        p.useCallback(() => {
            let e = r.current;
            t || 0 === a || null == e || ((e.volume = a), (e.currentTime = 0), e.play());
        }, [t, a])
    );
}
var et = a(299619),
    ea = a(818348),
    er = a(11435);
function ei(e) {
    let { isVisible: t } = e,
        a = p.useRef(null),
        r = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        n = t && !r;
    return (
        p.useEffect(() => {
            let e = a.current;
            null != e && (n ? e.play().catch(ea.tE) : e.pause());
        }, [n]),
        p.useEffect(() => {
            r && null != a.current && (a.current.currentTime = 1);
        }, [r]),
        (0, i.jsxs)("div", {
            className: er.Tp,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(et.A, {
                    ref: a,
                    className: er.Ki,
                    src: "https://cdn.discordapp.com/assets/content/a7a4300630ed2733eca4a8bb584c3086a66063d78e2f829faf465d96ff388a93.webm",
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                }),
                (0, i.jsx)("div", { className: er.D7 }),
            ],
        })
    );
}
var en = a(994641),
    es = a(475743),
    ec = a(190240);
function ed(e) {
    let {
            visible: t,
            enter: a,
            exit: r,
            keepMounted: n = !1,
            mountAfterDelay: s = !1,
            hiddenScale: c = 1,
            onExitComplete: d,
            className: l,
            style: o,
            children: u,
        } = e,
        h = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        f = p.useRef(null),
        [b, _] = p.useState(t),
        [x, A] = p.useState(t),
        v = p.useRef(null),
        w = (0, es.p0)({ value: u, shouldUpdate: t }),
        I = (0, es.p0)({ value: o, shouldUpdate: t }),
        E = (0, K.A)(() => {
            ((v.current = null), _(!1), d?.());
        }),
        j = t ? a : r,
        S = h ? 0 : j.delay,
        C = h ? 0 : j.duration,
        N = t && !b && !n,
        T = s && !h;
    p.useEffect(() => {
        if (!N) return;
        if (!T) return void _(!0);
        let e = setTimeout(() => _(!0), a.delay);
        return () => clearTimeout(e);
    }, [N, T, a.delay]);
    let R = p.useRef(!0);
    if (
        (p.useEffect(() => {
            if (R.current) {
                R.current = !1;
                return;
            }
            if ((null != v.current && (clearTimeout(v.current), (v.current = null)), t)) {
                n && _(!0);
                return;
            }
            (A(!1), (v.current = setTimeout(E, S + C)));
        }, [t]),
        p.useLayoutEffect(() => {
            t && b && !x && (f.current?.getBoundingClientRect(), A(!0));
        }, [t, b, x]),
        p.useEffect(
            () => () => {
                null != v.current && clearTimeout(v.current);
            },
            [],
        ),
        !b && !n)
    )
        return null;
    let O = t && !n && T ? 0 : S,
        M = {
            ...(t ? o : I),
            opacity: +!!x,
            transform: x || 1 === c ? void 0 : `scale(${c})`,
            transitionDuration: `${C}ms`,
            transitionDelay: `${O}ms`,
        };
    return (0, i.jsx)("div", {
        ref: f,
        className: m()(l, ec.q, { [ec.R]: !b }),
        style: M,
        inert: !t,
        "aria-hidden": !t,
        children: t || n ? u : w,
    });
}
var el = a(516749),
    eo = a(399667),
    eu = a(468311),
    eh = a(706121),
    ef = a(985747),
    eb = a(67915),
    ep = a(118531);
let e_ = {
    tex_aura_01_blossom: {
        url: "https://cdn.discordapp.com/assets/content/e2b0577c5815a08ed970f8192b862231a1ffe18387dcd7dcec888e9c3027199a.webp",
        riveId: 6946196,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_02_prism: {
        url: "https://cdn.discordapp.com/assets/content/d689a73838fcb85906b77e916194e0c392dd3ceddcc52061e56c63a966dcf1e2.webp",
        riveId: 6946199,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_03_shock: {
        url: "https://cdn.discordapp.com/assets/content/0705b7642d139a6163da7e61eff087f7b6e88e6407ab86dea3d05dc4e81a6f45.webp",
        riveId: 6946202,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_04_blaze: {
        url: "https://cdn.discordapp.com/assets/content/2a529cf90b15974fee17885a301d3367c56b2a1962931630210bf2a5f6bddedc.webp",
        riveId: 6946204,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_05_fated: {
        url: "https://cdn.discordapp.com/assets/content/cb5fcd7305a8925206c759e95257fdd5ce3f2f591bb351caf0029d5064d896b9.webp",
        riveId: 6946205,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_06_luster: {
        url: "https://cdn.discordapp.com/assets/content/59fe644414bdaad3017ede0d6a2a7d6433824a11addaa896d436e4da0e3280c6.webp",
        riveId: 6946206,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_07_bubbly: {
        url: "https://cdn.discordapp.com/assets/content/19b3d871b42fdca6a5c808842e204d98aa6523a54e793f3154e8e60b96b166ce.webp",
        riveId: 6946208,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_08_spooky: {
        url: "https://cdn.discordapp.com/assets/content/258f8c1eefdd4a4186b6e9f85d0986813469857414b1b5502c81078d9a76e98a.webp",
        riveId: 7026924,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_09_cursed: {
        url: "https://cdn.discordapp.com/assets/content/bb67049ba7ae915ec7e906730567a2781dfc96f5a135afa2f6942478e9f20f2c.webp",
        riveId: 7026931,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_10_magnetic: {
        url: "https://cdn.discordapp.com/assets/content/c3aa3b181bde82281f302a4c7eeda0192fd7f82b2de185e82daf61e15f257ead.webp",
        riveId: 6946211,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_11_radioactive: {
        url: "https://cdn.discordapp.com/assets/content/2c5a6cd560dc5b1f5331a8cfdd240307ac9f2943305681fc99eba17af68d8cec.webp",
        riveId: 6946212,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_12_elemental: {
        url: "https://cdn.discordapp.com/assets/content/27470dbd590f675c78e45d1918951e6e1eb0d9404f17d8c829b927b97ccc0528.webp",
        riveId: 6946214,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_13_shimmer: {
        url: "https://cdn.discordapp.com/assets/content/41e05e6577af1a5dff29c80f78be1c628e8d6ffdba6ab769900519d6466223b3.webp",
        riveId: 6946217,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_aura_14_witchy: {
        url: "https://cdn.discordapp.com/assets/content/c1d8b710eb16bc0e2723f17df37f9544c322f8b77f01c8ef416f210794896e80.webp",
        riveId: 7026932,
        width: 4080,
        height: 4080,
        widthAt1x: 2560,
    },
    tex_base_01_icy: {
        url: "https://cdn.discordapp.com/assets/content/214c4c8cd843cc9b7db38584271af549e503c30d2affabad5e6d84c323e45179.webp",
        riveId: 6945448,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_02_crimson: {
        url: "https://cdn.discordapp.com/assets/content/7a6fa404d1ae0d9e719adb9a9041ec6109bf8f1789ab1357d9ca027212929c8a.webp",
        riveId: 6945450,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_03_chrome: {
        url: "https://cdn.discordapp.com/assets/content/4271d26712fde40e2578d6492c5c253dc1b147da9e574974d047a5bc8861852c.webp",
        riveId: 6945451,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_04_galactic: {
        url: "https://cdn.discordapp.com/assets/content/0cb313653524f0ab1f32ae15dd5ff500820a295f54b9877b519a9a8360720c74.webp",
        riveId: 6945452,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_05_forrest: {
        url: "https://cdn.discordapp.com/assets/content/453d50df90b3dfd068fc0f0c35a81a4b04b183207005fb7a8a0b0c84ec91a5f8.webp",
        riveId: 6945454,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_06_mighnight: {
        url: "https://cdn.discordapp.com/assets/content/47310f91aeacf2740fcaa93ec5909d4712a57fc8f74d25b2d386fedaf5165421.webp",
        riveId: 6945456,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_07_glacier: {
        url: "https://cdn.discordapp.com/assets/content/6feb0011773e7103a7db28dd22764155386f5135dc7f80592823deb6d515401b.webp",
        riveId: 7026923,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_08_orange: {
        url: "https://cdn.discordapp.com/assets/content/e2bc9c46c3154b45b23488c9caa201eb5715b0d35a25847ae90aa0611649801a.webp",
        riveId: 6945457,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_09_pink: {
        url: "https://cdn.discordapp.com/assets/content/0c217d3822a9a28b0f1c482d028b5764af541e03a044c9c755d689066944f59e.webp",
        riveId: 6945459,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_10_red: {
        url: "https://cdn.discordapp.com/assets/content/c7eb150801b9cfdea20e22cec192e39f308d3ce26c076043545eed04ff9dd632.webp",
        riveId: 6945460,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_11_cobalt: {
        url: "https://cdn.discordapp.com/assets/content/be1e1c86c9ae36cb1e5d255f38ed2438a332666f35407c3fb9259b0912d23ace.webp",
        riveId: 6945462,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    "tex_base_12_x-ray": {
        url: "https://cdn.discordapp.com/assets/content/c5041017ae775909a614ca864fe8b0f4932ec57c3acbb9e1c57360ff3222fee6.webp",
        riveId: 6945463,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_13_liquid: {
        url: "https://cdn.discordapp.com/assets/content/de6b6adb1348e91b928d53193179d797838ac425c1bea23e592208c60bec2584.webp",
        riveId: 6945465,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_14_butter: {
        url: "https://cdn.discordapp.com/assets/content/b9b76c830a1966450017238c2a506857bff49ee9e6684995f7461bd873e4d8f4.webp",
        riveId: 6945464,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_15_iridescent: {
        url: "https://cdn.discordapp.com/assets/content/2eeb344ad5589f09df27ed729e5212ec9da26fc0517c424066038db963734ef9.webp",
        riveId: 6945468,
        width: 1309,
        height: 2068,
        widthAt1x: 273,
    },
    tex_base_shadow: {
        url: "https://cdn.discordapp.com/assets/content/ed8b72ee7b21e3fdfd09054e873dd9989a77d12902e5bed116dd1e5bc39b3658.webp",
        riveId: 6885304,
        width: 1008,
        height: 350,
        widthAt1x: 331,
    },
    tex_env_labNight_bg: {
        url: "https://cdn.discordapp.com/assets/content/5fcc2d762e62c2ae52c7381be2ed0f3dc816795344b9303a51024d0521447699.webp",
        riveId: 6979903,
        width: 3952,
        height: 2223,
        widthAt1x: 1968,
    },
    tex_env_labNight_bg_mobileLandscape: {
        url: "https://cdn.discordapp.com/assets/content/46cf720ddb76a5975b8705fd532e27e75f683a79f6842bb9b6cf60daa1691ce0.webp",
        riveId: 7118591,
        width: 4096,
        height: 2595,
        widthAt1x: 1470,
    },
    tex_env_labNight_bg_mobilePortrait: {
        url: "https://cdn.discordapp.com/assets/content/445d6d89646aa5eeacba5b6fe893db6ae931c1756946bee6eb026c5eb4a1f4a7.webp",
        riveId: 7088398,
        width: 2353,
        height: 3332,
        widthAt1x: 784,
    },
    tex_env_labNight_fgLeft: {
        url: "https://cdn.discordapp.com/assets/content/14b81d95ca0227535c38194f3961b6e0fb8df4d1fdbcad9133262605938e6c2a.webp",
        riveId: 6979899,
        width: 1462,
        height: 451,
        widthAt1x: 705,
    },
    tex_env_labNight_fgRight: {
        url: "https://cdn.discordapp.com/assets/content/c3b2c54e6d95d021851397aa1e6014d19759e4a13d0dfe604c912a4b030ff203.webp",
        riveId: 6979900,
        width: 1426,
        height: 2232,
        widthAt1x: 713,
    },
    tex_env_labNight_mgBottom: {
        url: "https://cdn.discordapp.com/assets/content/90c46b4aaf2be6f4539860ac7aef8b6d60ab0c4dbb42acb3755b78452a9dfa69.webp",
        riveId: 6979898,
        width: 1800,
        height: 514,
        widthAt1x: 900,
    },
    tex_env_labNight_mgBottomMobile: {
        url: "https://cdn.discordapp.com/assets/content/89370c20287193d1be0e5d7d3868d10bb6d09f35677be72957bf756da0873a4a.webp",
        riveId: 6979901,
        width: 1171,
        height: 364,
        widthAt1x: 564,
    },
    tex_env_labNight_mgLight: {
        url: "https://cdn.discordapp.com/assets/content/75888ea5b13919a455db725d7c7bff432de103b8b856333bf6293d916f42ab5e.webp",
        riveId: 6979902,
        width: 839,
        height: 1032,
        widthAt1x: 404,
    },
    tex_env_labNight_mgTop: {
        url: "https://cdn.discordapp.com/assets/content/ab91ef672e2676d9757f5a5fa465363d66024cff0c0dd9bb75cd6b355ba33d9e.webp",
        riveId: 6979904,
        width: 1162,
        height: 489,
        widthAt1x: 560,
    },
    tex_env_labNight_sky: {
        url: "https://cdn.discordapp.com/assets/content/7dde187de68290a9dfe1ff7e2521ade9682c866b64ec57e8c1d3e9278ddd73d6.webp",
        riveId: 6979905,
        width: 1919,
        height: 1426,
        widthAt1x: 925,
    },
    tex_face_06_confused_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/5122692930f1fc219e03764c6f075d0db23f2c9b9af4630493f5535edd190d28.webp",
        riveId: 6866859,
        width: 682,
        height: 341,
    },
    tex_face_07_anxious_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/cf1fd596a8f2180aa33d8be5f8a3e24c7e7d777e285ad9a0bd4270cdaff1a437.webp",
        riveId: 6866913,
        width: 458,
        height: 181,
    },
    tex_face_09_rage_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/bbdc9063a3ab4a299e686fb29b9121484d83c1a92fe09c9864cfdf5189407519.webp",
        riveId: 6863487,
        width: 900,
        height: 201,
    },
    tex_face_11_spellbound_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/30245c5db85935d260665cf86ebc95051b93f05a608bb7381b9848dacacc9d3c.webp",
        riveId: 6856738,
        width: 1106,
        height: 278,
    },
    tex_face_13_freeFall_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/63950cbbad9db04a28aff1fb86a0fa4a152f425f98c6456307726a006dcb29da.webp",
        riveId: 6866304,
        width: 391,
        height: 203,
    },
    tex_face_14_possessed_textureAtlas: {
        url: "https://cdn.discordapp.com/assets/content/c6866d54c44f1135bc370833b8c568d176c0cf8aeec1d218c3c2c6b055634866.webp",
        riveId: 6864828,
        width: 649,
        height: 525,
    },
    tex_face_spooked_drop: {
        url: "https://cdn.discordapp.com/assets/content/c0ef1aa0fe438130e637c52d9587c2bec5c175398843c085bf63d53a1cc60a7d.webp",
        riveId: 6825665,
        width: 30,
        height: 90,
    },
    tex_face_spooked_shadow: {
        url: "https://cdn.discordapp.com/assets/content/24fac27097b1200e730a4fe48358eb4a746963b3e635ae9582872a19e8b87a18.webp",
        riveId: 7104996,
        width: 677,
        height: 236,
    },
    tex_headwear_01_elvenHeadpiece: {
        url: "https://cdn.discordapp.com/assets/content/28b536f7927d3342a56e98def8d772fad9caf50a3e84c4b395b69311996fa1bc.webp",
        riveId: 6878398,
        width: 884,
        height: 374,
        widthAt1x: 182,
    },
    tex_headwear_02_headphones: {
        url: "https://cdn.discordapp.com/assets/content/eaddbf168d9c3299571d82b97821798842d31c12f9cd41f40ea41d3c16137428.webp",
        riveId: 7012013,
        width: 1472,
        height: 828,
        widthAt1x: 288,
    },
    tex_headwear_03_bananaPeel: {
        url: "https://cdn.discordapp.com/assets/content/f7927f8ad1872abbfb8f446df5d70c2374465a17ee7ddb8f696f048fceb00ea9.webp",
        riveId: 6944187,
        width: 1496,
        height: 891,
        widthAt1x: 312,
    },
    tex_headwear_04_piercings: {
        url: "https://cdn.discordapp.com/assets/content/798f9fa0977bad98ba128edf786dac742e3e524ee42db1e2ccdc2badefb01be1.webp",
        riveId: 6945559,
        width: 529,
        height: 460,
        widthAt1x: 106,
    },
    tex_headwear_05_headband: {
        url: "https://cdn.discordapp.com/assets/content/f17a9b3a038ff91e1227e415d533aa842b76be37ce631cd29bd435030543bc2c.webp",
        riveId: 6943812,
        width: 1679,
        height: 1219,
        widthAt1x: 335,
    },
    tex_headwear_06_sunGlasses: {
        url: "https://cdn.discordapp.com/assets/content/68df4258904c28d5690db05450566aa72ee50b8014200022ece682608e34edb1.webp",
        riveId: 6878347,
        width: 1287,
        height: 550,
        widthAt1x: 269,
    },
    tex_headwear_07_backwardHat: {
        url: "https://cdn.discordapp.com/assets/content/b14d1db9b5c859095e0ad401e0446c41c33302ecb43781ce0b370c7bf4d74b3f.webp",
        riveId: 6878399,
        width: 1394,
        height: 680,
        widthAt1x: 287,
    },
    tex_headwear_08_leaf: {
        url: "https://cdn.discordapp.com/assets/content/0126e4fc4942fd87a5d7324105a6a1aa21a343a78388539d088ec73ad7364e45.webp",
        riveId: 6943794,
        width: 1137,
        height: 379,
        widthAt1x: 228,
    },
    tex_headwear_09_fire: {
        url: "https://cdn.discordapp.com/assets/content/55947b2deb21a91c8f89dc38e7fcf7c399ca7ff0cf0c69237a83e3cb2b28a0ee.webp",
        riveId: 7476587,
        width: 1495,
        height: 943,
        widthAt1x: 298,
    },
    tex_headwear_10_halo: {
        url: "https://cdn.discordapp.com/assets/content/b6f7eb1bc7855139e3f66c67529fd90d0a1a4fe995f24cb14b1b2e2623e4436d.webp",
        riveId: 6878456,
        width: 1173,
        height: 529,
        widthAt1x: 234,
    },
    tex_headwear_11_brain: {
        url: "https://cdn.discordapp.com/assets/content/9e0e9f921f755f35bef890502dc0cf9038d39db1f0d3d620b16ece52b930dd87.webp",
        riveId: 6878244,
        width: 690,
        height: 460,
        widthAt1x: 138,
    },
    tex_headwear_12_trafficCone: {
        url: "https://cdn.discordapp.com/assets/content/903cce4ef4e1c6ad24851478bf625a36a906bb82882707616879e958edb531f2.webp",
        riveId: 6878330,
        width: 680,
        height: 646,
        widthAt1x: 140,
    },
    tex_headwear_13_teddyBeanie: {
        url: "https://cdn.discordapp.com/assets/content/43d66a791794137f8c58f316695969c80475667f166c8a5400a72bb9a42594bc.webp",
        riveId: 6878395,
        width: 1495,
        height: 874,
        widthAt1x: 298,
    },
    tex_headwear_14_crown: {
        url: "https://cdn.discordapp.com/assets/content/dd5b74e9f06b4b6ed8297ddb20b171f72266ed3984ea3a183345320a568cc80e.webp",
        riveId: 6878327,
        width: 946,
        height: 715,
        widthAt1x: 197,
    },
    tex_none: {
        url: "https://cdn.discordapp.com/assets/content/a0cbeae4f229972a95fe4b0855e085d1cbeb4ce09600f340f9629824fe163fd0.webp",
        riveId: 6585260,
        width: 1,
        height: 1,
    },
    tex_outfit_01_baddie: {
        url: "https://cdn.discordapp.com/assets/content/20f8d8a630fb70c6fb0cb8daea1e3a2ecb1a2d8633610fa6ea472924638dcbda.webp",
        riveId: 7373394,
        width: 1111,
        height: 836,
        widthAt1x: 232,
    },
    tex_outfit_01_baddie_monochrome: {
        url: "https://cdn.discordapp.com/assets/content/6d472ee3a9dfa1df1ad56ff76d2c01809de28ddc1a57f7e70e3e5ecdefdd34c5.webp",
        riveId: 7373045,
        width: 1111,
        height: 836,
        widthAt1x: 232,
    },
    tex_outfit_01_baddie_pastel: {
        url: "https://cdn.discordapp.com/assets/content/20928b435b0ce3f20fa899e27eec24efa6126112de3536ffd5a7bfba3cb513e0.webp",
        riveId: 7373052,
        width: 1111,
        height: 836,
        widthAt1x: 232,
    },
    tex_outfit_01_baddie_sunset: {
        url: "https://cdn.discordapp.com/assets/content/4991a68749638a165645df2325636ef0cf900c84f384b711dc9169a202dbf458.webp",
        riveId: 7373057,
        width: 1111,
        height: 836,
        widthAt1x: 232,
    },
    tex_outfit_01_baddie_violet: {
        url: "https://cdn.discordapp.com/assets/content/0d7c10a84fe50348366c82a3dd2abdbcc278f821580ed07bf62430ebb4a7f164.webp",
        riveId: 7373035,
        width: 1111,
        height: 836,
        widthAt1x: 232,
    },
    tex_outfit_02_trash: {
        url: "https://cdn.discordapp.com/assets/content/dd2dd4c0bd3ac506189e11e973b0a7a6b6c08bdcafaf6d0dbc439620e2863bad.webp",
        riveId: 7373757,
        width: 1541,
        height: 1058,
        widthAt1x: 308,
    },
    tex_outfit_02_trash_blackout: {
        url: "https://cdn.discordapp.com/assets/content/212f4651cd2d18fa928ea3bf93210331b35609c397e62b80623920ad6d756f58.webp",
        riveId: 7373082,
        width: 1541,
        height: 1058,
        widthAt1x: 308,
    },
    tex_outfit_02_trash_bubblegum: {
        url: "https://cdn.discordapp.com/assets/content/457b66bdf129645e59f57604f8393ea0074134eba40847805e3fdcdb47da1761.webp",
        riveId: 7373086,
        width: 1541,
        height: 1058,
        widthAt1x: 308,
    },
    tex_outfit_02_trash_caution: {
        url: "https://cdn.discordapp.com/assets/content/0fa277da73c958cfc728a114552844dce98ed9a6caa564940fc6119c8228e5cf.webp",
        riveId: 7373096,
        width: 1541,
        height: 1058,
        widthAt1x: 308,
    },
    tex_outfit_02_trash_toxic: {
        url: "https://cdn.discordapp.com/assets/content/1229e33632a8d762467c7f84937ccf706fd2c1e3534f348da2837623e714d609.webp",
        riveId: 7373119,
        width: 1541,
        height: 1058,
        widthAt1x: 308,
    },
    tex_outfit_03_streamer: {
        url: "https://cdn.discordapp.com/assets/content/cc2068e79715b583b34b773978af15d7d010d01882fc7c126145643c47a0f903.webp",
        riveId: 7373758,
        width: 986,
        height: 952,
        widthAt1x: 203,
    },
    tex_outfit_03_streamer_flames: {
        url: "https://cdn.discordapp.com/assets/content/fb878dec02847447bc56cab636f0dc7c884b63ba8d38d400aaebe20a5155a4c1.webp",
        riveId: 7373207,
        width: 986,
        height: 952,
        widthAt1x: 203,
    },
    tex_outfit_03_streamer_smiley: {
        url: "https://cdn.discordapp.com/assets/content/6fcd7ec5df2282eab668a72dca12267101c0df4eabc997c75f4c9c82f00e8e60.webp",
        riveId: 7373229,
        width: 986,
        height: 952,
        widthAt1x: 203,
    },
    tex_outfit_03_streamer_stripes: {
        url: "https://cdn.discordapp.com/assets/content/9c037133af3a11e12c363d4c2cab916ac40830cea2a8f32e8a8f068b5e541fa1.webp",
        riveId: 7373237,
        width: 986,
        height: 952,
        widthAt1x: 203,
    },
    tex_outfit_03_streamer_vintage: {
        url: "https://cdn.discordapp.com/assets/content/5066ee834b18f4abe6b06c3737342a44618c29c65646c8363c404db8bb7b274e.webp",
        riveId: 7373246,
        width: 986,
        height: 952,
        widthAt1x: 203,
    },
    tex_outfit_04_camper: {
        url: "https://cdn.discordapp.com/assets/content/1fff16ebfeab6fafd6db836f5188a9dcefa1aa43f295e6b3ab9c093bb7b62fb0.webp",
        riveId: 7373760,
        width: 924,
        height: 803,
        widthAt1x: 193,
    },
    tex_outfit_04_camper_amber: {
        url: "https://cdn.discordapp.com/assets/content/96c1393dd14d030e54e97b5411994a5d407868bf441d64c6ec386d230379e7e0.webp",
        riveId: 7373265,
        width: 924,
        height: 803,
        widthAt1x: 193,
    },
    tex_outfit_04_camper_glamp: {
        url: "https://cdn.discordapp.com/assets/content/df1d8b139641b52ace6730d6b7be75d328ee698c48e3103e5e07e49c26889f49.webp",
        riveId: 7373268,
        width: 924,
        height: 803,
        widthAt1x: 193,
    },
    tex_outfit_04_camper_plaid: {
        url: "https://cdn.discordapp.com/assets/content/6f168b41a13bba2a003a0ad30a9a8ed91b9cde963e65f1673775860d01a6804c.webp",
        riveId: 7373269,
        width: 924,
        height: 803,
        widthAt1x: 193,
    },
    tex_outfit_04_camper_swamp: {
        url: "https://cdn.discordapp.com/assets/content/e6c7749c841cc7a25843dad45e4e3d80e99e4b09e0b5c5864edfd4584ae93583.webp",
        riveId: 7373270,
        width: 924,
        height: 803,
        widthAt1x: 193,
    },
    tex_outfit_05_athlete: {
        url: "https://cdn.discordapp.com/assets/content/21da90497aa6b2c4ab790c0008db1f1465a5c9db4eb17055e3198b55ccd1e7f4.webp",
        riveId: 7373767,
        width: 1288,
        height: 874,
        widthAt1x: 252,
    },
    tex_outfit_05_athlete_blocked: {
        url: "https://cdn.discordapp.com/assets/content/cce0b4494599aa8920d011937b56131b85364b9b9be41712c3223ef55128a550.webp",
        riveId: 7373272,
        width: 1288,
        height: 874,
        widthAt1x: 252,
    },
    tex_outfit_05_athlete_checkered: {
        url: "https://cdn.discordapp.com/assets/content/f02e0c0748217a994ac0b399eaae937961c78e45a8b3a0b813d0dd4decac8a12.webp",
        riveId: 7373273,
        width: 1288,
        height: 874,
        widthAt1x: 252,
    },
    tex_outfit_05_athlete_faded: {
        url: "https://cdn.discordapp.com/assets/content/d8c403eaca575fd81fbe357d76f288fc73c498899cac70b5d16f4aeaf5b36759.webp",
        riveId: 7373278,
        width: 1288,
        height: 874,
        widthAt1x: 252,
    },
    tex_outfit_05_athlete_lined: {
        url: "https://cdn.discordapp.com/assets/content/f969005f0e21cc09b3c29f9867c7cdca1a406623f2669e1fdf742551068ccaf0.webp",
        riveId: 7373295,
        width: 1288,
        height: 874,
        widthAt1x: 252,
    },
    tex_outfit_06_cowpoke: {
        url: "https://cdn.discordapp.com/assets/content/961bad1b5c59dd58316636ce47d5e740ce68245bc16cafcc5f2233791adaad75.webp",
        riveId: 7373768,
        width: 1357,
        height: 874,
        widthAt1x: 271,
    },
    tex_outfit_06_cowpoke_blush: {
        url: "https://cdn.discordapp.com/assets/content/b98eb8bdaa4e4d27e13b5bcea6a6d0ab181066058770ae4d6217c2d3329ae87a.webp",
        riveId: 7373303,
        width: 1357,
        height: 874,
        widthAt1x: 271,
    },
    tex_outfit_06_cowpoke_denim: {
        url: "https://cdn.discordapp.com/assets/content/4391125bba3639f903db823d4a7c077d5bec530f6baa20b4905d519495805097.webp",
        riveId: 7373324,
        width: 1357,
        height: 874,
        widthAt1x: 271,
    },
    tex_outfit_06_cowpoke_onyx: {
        url: "https://cdn.discordapp.com/assets/content/dfcdf8fcab5f44c6c6333cb897894ed190d87176213b36a529a8acd2abac2517.webp",
        riveId: 7373360,
        width: 1357,
        height: 874,
        widthAt1x: 271,
    },
    tex_outfit_06_cowpoke_steel: {
        url: "https://cdn.discordapp.com/assets/content/75d84bcc6314cc16dd3d5fee7c45680b6e4820db09083f84b206eea67274c957.webp",
        riveId: 7373396,
        width: 1357,
        height: 874,
        widthAt1x: 271,
    },
    tex_outfit_07_goth: {
        url: "https://cdn.discordapp.com/assets/content/818260b14a9faa46494a1b2c72b382c62d8efef0da394f14979ddb2023145a87.webp",
        riveId: 7373769,
        width: 1375,
        height: 814,
        widthAt1x: 287,
    },
    tex_outfit_07_goth_raven: {
        url: "https://cdn.discordapp.com/assets/content/c2327847cdbe1c4687c23a9941c6fa325eafb64b4efd904e92936d0391334d39.webp",
        riveId: 7373444,
        width: 1375,
        height: 814,
        widthAt1x: 287,
    },
    tex_outfit_07_goth_serpent: {
        url: "https://cdn.discordapp.com/assets/content/d162b30e51d8fa96779badf221acc9e7c318b062422e02746812368e584f6b1a.webp",
        riveId: 7373483,
        width: 1375,
        height: 814,
        widthAt1x: 287,
    },
    tex_outfit_07_goth_siren: {
        url: "https://cdn.discordapp.com/assets/content/5dbb885fcfdcc6f75086540e721f8b5f78687b2293c99797a19196d58c7ab929.webp",
        riveId: 7373523,
        width: 1375,
        height: 814,
        widthAt1x: 287,
    },
    tex_outfit_07_goth_vamp: {
        url: "https://cdn.discordapp.com/assets/content/5b9ba9474a4d2f338080a20450344eed740c5442e6c7d86e5bb29bb3f8be3932.webp",
        riveId: 7373540,
        width: 1375,
        height: 814,
        widthAt1x: 287,
    },
    tex_outfit_08_astronaut: {
        url: "https://cdn.discordapp.com/assets/content/ed6b03979ec380fab042dc166ff04edffa5fc9380368a9ba43e4d11933654d03.webp",
        riveId: 7373770,
        width: 986,
        height: 884,
        widthAt1x: 203,
    },
    tex_outfit_08_astronaut_cosmic: {
        url: "https://cdn.discordapp.com/assets/content/51f350adf9002746616dc3c44343e42d5e0799be48ca370e7c41d4bb515dc24b.webp",
        riveId: 7373571,
        width: 986,
        height: 884,
        widthAt1x: 203,
    },
    tex_outfit_08_astronaut_martian: {
        url: "https://cdn.discordapp.com/assets/content/019a03969ed63c46a42808883e0622999cf74b88c41f8d507bc92c0288501f6a.webp",
        riveId: 7373578,
        width: 986,
        height: 884,
        widthAt1x: 203,
    },
    tex_outfit_08_astronaut_solar: {
        url: "https://cdn.discordapp.com/assets/content/c6f109186d9f124448b4c111d67d3938fa9c13cdde4e794695d8cd6f3259c301.webp",
        riveId: 7373580,
        width: 986,
        height: 884,
        widthAt1x: 203,
    },
    tex_outfit_08_astronaut_stardust: {
        url: "https://cdn.discordapp.com/assets/content/252f5346b07056f111e37a4386407783b5891ffc622d7c387196a1825714bad7.webp",
        riveId: 7373583,
        width: 986,
        height: 884,
        widthAt1x: 203,
    },
    tex_outfit_09_jester: {
        url: "https://cdn.discordapp.com/assets/content/17c57891f2a18f8d67656de287e73446a7884b9cb18391ebf0ee941ba23313a7.webp",
        riveId: 6998778,
        width: 1081,
        height: 897,
        widthAt1x: 216,
    },
    tex_outfit_09_jester_carnival: {
        url: "https://cdn.discordapp.com/assets/content/03ca1d6fb7dd56e4dede50b26d3d9bb1b5675c64a66df2b782c325db574f6089.webp",
        riveId: 6998764,
        width: 1081,
        height: 897,
        widthAt1x: 216,
    },
    tex_outfit_09_jester_confetti: {
        url: "https://cdn.discordapp.com/assets/content/0f1ea523a6ffbbaff905cf55c1fd8cf53ec7bb0292edd8e25a23d2fad2a4a758.webp",
        riveId: 7373862,
        width: 1081,
        height: 897,
        widthAt1x: 216,
    },
    tex_outfit_09_jester_nightfall: {
        url: "https://cdn.discordapp.com/assets/content/ad1a5bbca04ec8809e67230269b592f3619066068e675e570569f1c94eb10d7a.webp",
        riveId: 7373867,
        width: 1081,
        height: 897,
        widthAt1x: 216,
    },
    tex_outfit_09_jester_sunrise: {
        url: "https://cdn.discordapp.com/assets/content/b307e09c753d5efaa19f2734b7afbb91578bcd014fc243b1f41b513759f7c8bb.webp",
        riveId: 6998772,
        width: 1081,
        height: 897,
        widthAt1x: 216,
    },
    tex_outfit_10_traveler: {
        url: "https://cdn.discordapp.com/assets/content/7b27c78fd92c6f5ee45744f0f2d7c6641ad60ecd58331ddbc0be926c4c1e308c.webp",
        riveId: 7373772,
        width: 946,
        height: 825,
        widthAt1x: 197,
    },
    tex_outfit_10_traveler_chrono: {
        url: "https://cdn.discordapp.com/assets/content/43bd34a6e48ace56d62f288f9d4beac9dee012edbc804407c1dfeb358c35e67d.webp",
        riveId: 7373869,
        width: 946,
        height: 825,
        widthAt1x: 197,
    },
    tex_outfit_10_traveler_haze: {
        url: "https://cdn.discordapp.com/assets/content/7b1f38974858e752182baf26ee2a1f89bcd28bb3566d80ba0b99f61e466f6e93.webp",
        riveId: 7373871,
        width: 946,
        height: 825,
        widthAt1x: 197,
    },
    tex_outfit_10_traveler_moss: {
        url: "https://cdn.discordapp.com/assets/content/1ce8ee2ec7b93ee35b3af711c33eede3ce50f07172facf6717c88f1091f5e504.webp",
        riveId: 6945600,
        width: 946,
        height: 825,
        widthAt1x: 197,
    },
    tex_outfit_10_traveler_umber: {
        url: "https://cdn.discordapp.com/assets/content/c77f5b341cc51464d2078950802b3b458317ec72cb61070a7f28f447eb5147fb.webp",
        riveId: 7373876,
        width: 946,
        height: 825,
        widthAt1x: 197,
    },
    tex_outfit_11_mage: {
        url: "https://cdn.discordapp.com/assets/content/ada85d8e4f4add7e398c5b204c2a8255946766289428c2a2dd36c773831f484f.webp",
        riveId: 7373774,
        width: 1122,
        height: 913,
        widthAt1x: 234,
    },
    tex_outfit_11_mage_dusk: {
        url: "https://cdn.discordapp.com/assets/content/a87f26ba1f84a141e6f2991f47a1ef781389033ab54928ff511e5355e84ed6ad.webp",
        riveId: 7373888,
        width: 1122,
        height: 913,
        widthAt1x: 234,
    },
    tex_outfit_11_mage_shadow: {
        url: "https://cdn.discordapp.com/assets/content/396531678d1213980197c3d4ae3da6fa4a24ce300e2c23dfda509522d768f3b7.webp",
        riveId: 7373892,
        width: 1122,
        height: 913,
        widthAt1x: 234,
    },
    tex_outfit_11_mage_wildwood: {
        url: "https://cdn.discordapp.com/assets/content/8720408e9648dc12a30225c43f7331bf40bd97f2bef32efd34ad73757a8a404a.webp",
        riveId: 7373907,
        width: 1122,
        height: 913,
        widthAt1x: 234,
    },
    tex_outfit_11_mage_winter: {
        url: "https://cdn.discordapp.com/assets/content/3ec4b4f145367c3559af97c23f2d2cbcbdfb3d45e2533e2f9357b103871e66fe.webp",
        riveId: 7373914,
        width: 1122,
        height: 913,
        widthAt1x: 234,
    },
    tex_outfit_12_mech: {
        url: "https://cdn.discordapp.com/assets/content/374dcefa8abedf0253ab2cb7cb2c0fa0970e4404a61529875669980364acc30a.webp",
        riveId: 6879169,
        width: 1023,
        height: 836,
        widthAt1x: 214,
    },
    tex_outfit_12_mech_aero: {
        url: "https://cdn.discordapp.com/assets/content/0187e673dfe835f39b3e0fc5c8895bc49a41df33e532d6184549031f9df173fe.webp",
        riveId: 7373915,
        width: 1023,
        height: 836,
        widthAt1x: 214,
    },
    tex_outfit_12_mech_sandstorm: {
        url: "https://cdn.discordapp.com/assets/content/dba2cf636a3929d4f6d189e877dae3ac4177d1f482b5442ed91e9561d95a7fde.webp",
        riveId: 6945609,
        width: 1023,
        height: 836,
        widthAt1x: 214,
    },
    tex_outfit_12_mech_ultraviolet: {
        url: "https://cdn.discordapp.com/assets/content/7a671dbf6449baba2ef4770e47af5c476d3dd9746da1057b98bc9cfee55dc913.webp",
        riveId: 6945612,
        width: 1023,
        height: 836,
        widthAt1x: 214,
    },
    tex_outfit_12_mech_viper: {
        url: "https://cdn.discordapp.com/assets/content/01f331284cf426f6b54910a8b4b4af41ad130ad309ce050676fa1bc7e742ae77.webp",
        riveId: 6945613,
        width: 1023,
        height: 836,
        widthAt1x: 214,
    },
    tex_outfit_13_knight: {
        url: "https://cdn.discordapp.com/assets/content/fa5a6748f74956125d199ca10b6a60ea97a80cb6eac331f2aaf234c9aaa1779f.webp",
        riveId: 7373786,
        width: 1035,
        height: 874,
        widthAt1x: 207,
    },
    tex_outfit_13_knight_glacier: {
        url: "https://cdn.discordapp.com/assets/content/4b896a993bcc24782124d8661c74174149cffc035e5abaad20d6d7b736875c1e.webp",
        riveId: 7373968,
        width: 1035,
        height: 874,
        widthAt1x: 207,
    },
    tex_outfit_13_knight_iron: {
        url: "https://cdn.discordapp.com/assets/content/304e3eb4edfee15b0742caff2c69a9b175203e524429c7df8e142f341d5f343e.webp",
        riveId: 7373976,
        width: 1035,
        height: 874,
        widthAt1x: 207,
    },
    tex_outfit_13_knight_petal: {
        url: "https://cdn.discordapp.com/assets/content/d3e61696b9e561a8ff5f98951cf790306d9a7e8eb81e05ad47a7221db2c8d9fb.webp",
        riveId: 7374038,
        width: 1035,
        height: 874,
        widthAt1x: 207,
    },
    tex_outfit_13_knight_rust: {
        url: "https://cdn.discordapp.com/assets/content/3b887f6dde14ae5d5203c387aa71b4841dce256c76a02897dc22fa81eb5718d6.webp",
        riveId: 7374084,
        width: 1035,
        height: 874,
        widthAt1x: 207,
    },
    tex_outfit_14_magical: {
        url: "https://cdn.discordapp.com/assets/content/11db8197785d9434c2651516d5284c1df6d21966c0c37943afe4a66eb40fa3fb.webp",
        riveId: 7373809,
        width: 880,
        height: 781,
        widthAt1x: 184,
    },
    tex_outfit_14_magical_amethyst: {
        url: "https://cdn.discordapp.com/assets/content/ac4b59aa4fd6cef322507ea79bba6b786758b063b65516aa0619930815726053.webp",
        riveId: 7374096,
        width: 880,
        height: 781,
        widthAt1x: 184,
    },
    tex_outfit_14_magical_citrine: {
        url: "https://cdn.discordapp.com/assets/content/f9b6543f6f441ab9219231b26e4678734211b3cd4281b2def579a1b693645bf7.webp",
        riveId: 7374100,
        width: 880,
        height: 781,
        widthAt1x: 184,
    },
    tex_outfit_14_magical_frost: {
        url: "https://cdn.discordapp.com/assets/content/d2d9225ef9bd6672ce59b64d7432af1327456310e26602f919dafbc57323dbae.webp",
        riveId: 7374112,
        width: 880,
        height: 781,
        widthAt1x: 184,
    },
    tex_outfit_14_magical_sapphire: {
        url: "https://cdn.discordapp.com/assets/content/76cb60e4c7cee20be9fd070e89afe76e1001d8a50cd5c71f6ab1fdb23cf197ae.webp",
        riveId: 7374113,
        width: 880,
        height: 781,
        widthAt1x: 184,
    },
    tex_shoes_01_sneakers: {
        url: "https://cdn.discordapp.com/assets/content/722d815b75dd143e886bc2680f2acba82611c04914496e46ff0515c5d5ecc4a1.webp",
        riveId: 6880490,
        width: 920,
        height: 322,
        widthAt1x: 180,
    },
    tex_shoes_02_socks: {
        url: "https://cdn.discordapp.com/assets/content/7415d631135b2153b9e588e6817db57d08061b66a7d9beaab20df69bcd4632de.webp",
        riveId: 6880573,
        width: 920,
        height: 276,
        widthAt1x: 180,
    },
    tex_shoes_03_wumpusSlippers: {
        url: "https://cdn.discordapp.com/assets/content/63a62bd85b876037b8699ca488e2f19cd6364b1202509dc40accd8494235d512.webp",
        riveId: 6880448,
        width: 759,
        height: 253,
        widthAt1x: 153,
    },
    tex_shoes_04_bionic: {
        url: "https://cdn.discordapp.com/assets/content/0cf3432ffb8561302933202d0fecfd3b3ee624833864220a4fe5f8f43c535562.webp",
        riveId: 6880556,
        width: 828,
        height: 230,
        widthAt1x: 162,
    },
    tex_shoes_05_platforms: {
        url: "https://cdn.discordapp.com/assets/content/616a706d00110b2c5630b38f8b74e27e0815fd5c5948125e800e5e6e32147f98.webp",
        riveId: 7026898,
        width: 828,
        height: 322,
        widthAt1x: 162,
    },
    tex_shoes_06_westernboots: {
        url: "https://cdn.discordapp.com/assets/content/6176ba60d88bb2a1beceb69c86be3f58c3c00545f2ee0d42bd7de7fc91956a20.webp",
        riveId: 7026900,
        width: 792,
        height: 209,
        widthAt1x: 165,
    },
    tex_shoes_07_kittyPaws: {
        url: "https://cdn.discordapp.com/assets/content/2f149796ffdd9233a8565cc27b27aa17ce132bbafbd7f1ba262226cab145b5bf.webp",
        riveId: 7026901,
        width: 920,
        height: 276,
        widthAt1x: 180,
    },
    tex_shoes_08_rollerSkates: {
        url: "https://cdn.discordapp.com/assets/content/d5ee92eaad271cbf070120bf89554494a2db3cbc8efe2fee9ec55ba1adbe9ce2.webp",
        riveId: 7026902,
        width: 759,
        height: 275,
        widthAt1x: 158,
    },
    tex_shoes_09_snowShoes: {
        url: "https://cdn.discordapp.com/assets/content/1518d959e43eb3f627d3cad01f6f84283b968be784c6e6f84aacc51060af6ffe.webp",
        riveId: 6880513,
        width: 828,
        height: 230,
        widthAt1x: 162,
    },
    tex_shoes_10_icarusSandals: {
        url: "https://cdn.discordapp.com/assets/content/31b6c24725e5aa7d17efcb421c512175d97e2668bdac43358ff80295f3061b34.webp",
        riveId: 7074384,
        width: 897,
        height: 322,
        widthAt1x: 179,
    },
    tex_shoes_11_clownShoes: {
        url: "https://cdn.discordapp.com/assets/content/fafcdac3bb0fa0f68bcfaf2a396f128f7d2657f41b13cdc8ccb773ef1afbb07b.webp",
        riveId: 7026915,
        width: 989,
        height: 276,
        widthAt1x: 197,
    },
    tex_shoes_12_fancyHeel: {
        url: "https://cdn.discordapp.com/assets/content/33e861aaf6ed22be6b3904101304476441adade0a18eb7160e592d27acd9a5ec.webp",
        riveId: 6880487,
        width: 920,
        height: 276,
        widthAt1x: 180,
    },
    tex_shoes_13_ballet: {
        url: "https://cdn.discordapp.com/assets/content/26aa887cfdf872b6856dc23fc70d1525533c5693556cdfb6f0bee64a04099633.webp",
        riveId: 7026916,
        width: 828,
        height: 207,
        widthAt1x: 164,
    },
    tex_shoes_14_cyberStompers: {
        url: "https://cdn.discordapp.com/assets/content/c07e3ec373dafcc98bc878949759085344ba8ccfda3ee93d80d73e51b259a773.webp",
        riveId: 7026917,
        width: 874,
        height: 230,
        widthAt1x: 171,
    },
    tex_wearable_01_stickers: {
        url: "https://cdn.discordapp.com/assets/content/c99bf6e7650d4fb9433fc4c3bc79fa70dc278ec19e16d4be64a1859797679c38.webp",
        riveId: 6880478,
        width: 1265,
        height: 1144,
        widthAt1x: 264,
    },
    tex_wearable_02_tote: {
        url: "https://cdn.discordapp.com/assets/content/8418825bb54bffaa5780520eba8320918a64bc0fe7162569c096208d8677c529.webp",
        riveId: 6880476,
        width: 391,
        height: 506,
        widthAt1x: 78,
    },
    tex_wearable_03_angelWings: {
        url: "https://cdn.discordapp.com/assets/content/2ec0ee09a2c3094a0c09e5b075b109a5e2a2230e634756b458fa9a86cc64aac4.webp",
        riveId: 6880634,
        width: 2024,
        height: 644,
        widthAt1x: 396,
    },
    tex_wearable_04_skateboard: {
        url: "https://cdn.discordapp.com/assets/content/bf87be666f5c1d04a8821e5ae2e1f5b5d3fc5d60280303df8e06a9f366ff67da.webp",
        riveId: 6880472,
        width: 407,
        height: 605,
        widthAt1x: 85,
    },
    tex_wearable_05_dragonWings: {
        url: "https://cdn.discordapp.com/assets/content/1bd761593c4e49c33c0368f6d546679a9df805a79828fafc1ae57e395fab713e.webp",
        riveId: 6945412,
        width: 2392,
        height: 1748,
        widthAt1x: 468,
    },
    tex_wearable_06_takeOutBag: {
        url: "https://cdn.discordapp.com/assets/content/c74b3a10976f8734a0d8ec664f4112c1b26c7f12aada1216b8317d724c1f791f.webp",
        riveId: 6880614,
        width: 345,
        height: 391,
        widthAt1x: 69,
    },
    tex_wearable_07_pixelWrench: {
        url: "https://cdn.discordapp.com/assets/content/85d71b12477b3710167aa7f228e6bdcfd0c80d165b6314f373e839f2b2053a69.webp",
        riveId: 7058139,
        width: 638,
        height: 473,
        widthAt1x: 133,
    },
    tex_wearable_08_wizardStaff: {
        url: "https://cdn.discordapp.com/assets/content/b3a8ae715f973e23817f17955b3b1c69e206ea0cbf9fe92f6c423aa0de4fd66c.webp",
        riveId: 6978663,
        width: 770,
        height: 1111,
        widthAt1x: 161,
    },
    tex_wearable_09_mechWings: {
        url: "https://cdn.discordapp.com/assets/content/8ecaf8d5340231cd9a94e6e48d20fcaad58e934f67735afb9957a1ef0294dc75.webp",
        riveId: 6880609,
        width: 2116,
        height: 644,
        widthAt1x: 414,
    },
    tex_wearable_10_sword_spritesheet: {
        url: "https://cdn.discordapp.com/assets/content/755e855227622ad212cdd19a32d5c810effb4de8570cb9595ff6551db1c15d40.webp",
        riveId: 7026804,
        width: 4095,
        height: 3652,
        widthAt1x: 905,
    },
    tex_wearable_11_deviantTail: {
        url: "https://cdn.discordapp.com/assets/content/580ff15bbade3c93e130b0213b7cf3e6ca96de6ccd387eded2462eed93c83acf.webp",
        riveId: 7000661,
        width: 850,
        height: 748,
        widthAt1x: 175,
    },
    tex_wearable_11_deviantTail_smoke_active_spritesheet: {
        url: "https://cdn.discordapp.com/assets/content/93a944169c9b66e43d767c6c62dc1ff5ed6779f77de78ce47b34ac5dbb6ea5b2.webp",
        riveId: 7190581,
        width: 3072,
        height: 4096,
        widthAt1x: 900,
    },
    tex_wearable_11_deviantTail_smoke_idle_spritesheet: {
        url: "https://cdn.discordapp.com/assets/content/aaabbf067145508adf0da0e898ec4434446de43808ecdd98f75f8fed2a57cfa0.webp",
        riveId: 7190582,
        width: 3072,
        height: 4096,
        widthAt1x: 900,
    },
    tex_wearable_12_magicalStaff: {
        url: "https://cdn.discordapp.com/assets/content/d8d4dbae472982c2ab1537504dba4aa659314eb7ccc5feffdc08e971bdee8ca2.webp",
        riveId: 6944077,
        width: 782,
        height: 943,
        widthAt1x: 156,
    },
    tex_wearable_13_butterflyWings: {
        url: "https://cdn.discordapp.com/assets/content/0932a8b5ab920c0a086d3c3112912d0b5620bd712a924ceb90e661bcb9e56db4.webp",
        riveId: 6797765,
        width: 2583,
        height: 2583,
        widthAt1x: 517,
    },
    tex_wearable_14_catBackpack: {
        url: "https://cdn.discordapp.com/assets/content/07f05b77f8a5eff35b91154095fdaa503c379ff5b514802d88a353e86adb3096.webp",
        riveId: 6944650,
        width: 506,
        height: 529,
        widthAt1x: 101,
    },
    tex_wireframe_spritesheet: {
        url: "https://cdn.discordapp.com/assets/content/df0bc8b307f84dcb7044c1f8b571bb41716dd891da077311940d4e8003b2fb9d.webp",
        riveId: 7103978,
        width: 4032,
        height: 4080,
        widthAt1x: 2016,
    },
};
function em(e) {
    return { name: e, url: e_[e].url };
}
let ex = em("tex_none"),
    eg = {
        [ef.N.NONE]: 0,
        [ef.N.CAP]: 7,
        [ef.N.ELVEN_HEADPIECE]: 1,
        [ef.N.HEADPHONES]: 2,
        [ef.N.TEDDY_BEANIE]: 13,
        [ef.N.PIERCINGS]: 4,
        [ef.N.HEADBAND]: 5,
        [ef.N.SUNGLASSES]: 6,
        [ef.N.BANANA_PEEL]: 3,
        [ef.N.LEAF]: 8,
        [ef.N.FIRE]: 9,
        [ef.N.HALO]: 10,
        [ef.N.BRAIN]: 11,
        [ef.N.TRAFFIC_CONE]: 12,
        [ef.N.CROWN]: 14,
    },
    eA = {
        [ep.Z.NONE]: 0,
        [ep.Z.ANGEL_WINGS]: 3,
        [ep.Z.STICKERS]: 1,
        [ep.Z.TOTE]: 2,
        [ep.Z.WIZARD_STAFF]: 8,
        [ep.Z.SKATEBOARD]: 4,
        [ep.Z.DRAGON_WINGS]: 5,
        [ep.Z.TAKE_OUT_BAG]: 6,
        [ep.Z.PIXEL_WRENCH]: 7,
        [ep.Z.MECH_WINGS]: 9,
        [ep.Z.SWORD]: 10,
        [ep.Z.DEVIANT_TAIL]: 11,
        [ep.Z.MAGICAL_STAFF]: 12,
        [ep.Z.BUTTERFLY_WINGS]: 13,
        [ep.Z.CAT_BACKPACK]: 14,
    },
    ev = {
        [eu.X.NONE]: ex,
        [eu.X.BLAZE]: em("tex_aura_04_blaze"),
        [eu.X.BLOSSOM]: em("tex_aura_01_blossom"),
        [eu.X.PRISM]: em("tex_aura_02_prism"),
        [eu.X.SHOCK]: em("tex_aura_03_shock"),
        [eu.X.FATED]: em("tex_aura_05_fated"),
        [eu.X.LUSTER]: em("tex_aura_06_luster"),
        [eu.X.BUBBLES]: em("tex_aura_07_bubbly"),
        [eu.X.SPOOKY]: em("tex_aura_08_spooky"),
        [eu.X.CURSED]: em("tex_aura_09_cursed"),
        [eu.X.MAGNETIC]: em("tex_aura_10_magnetic"),
        [eu.X.RADIOACTIVE]: em("tex_aura_11_radioactive"),
        [eu.X.ELEMENTAL]: em("tex_aura_12_elemental"),
        [eu.X.SHIMMER]: em("tex_aura_13_shimmer"),
        [eu.X.WITCHY]: em("tex_aura_14_witchy"),
    },
    ew = {
        [eh.R.ICY]: em("tex_base_01_icy"),
        [eh.R.CRIMSON]: em("tex_base_02_crimson"),
        [eh.R.CHROME]: em("tex_base_03_chrome"),
        [eh.R.GALACTIC]: em("tex_base_04_galactic"),
        [eh.R.FOREST]: em("tex_base_05_forrest"),
        [eh.R.MIDNIGHT]: em("tex_base_06_mighnight"),
        [eh.R.GLACIER]: em("tex_base_07_glacier"),
        [eh.R.ORANGE]: em("tex_base_08_orange"),
        [eh.R.PURPLE]: em("tex_base_09_pink"),
        [eh.R.RED]: em("tex_base_10_red"),
        [eh.R.COBALT]: em("tex_base_11_cobalt"),
        [eh.R.X_RAY]: em("tex_base_12_x-ray"),
        [eh.R.LIQUID]: em("tex_base_13_liquid"),
        [eh.R.BUTTER]: em("tex_base_14_butter"),
        [eh.R.IRIDESCENT]: em("tex_base_15_iridescent"),
    },
    eI = {
        [eb.r.NONE]: null,
        [eb.r.BADDIE_DEFAULT]: { riveId: 1, texture: em("tex_outfit_01_baddie") },
        [eb.r.TRAVELER_DEFAULT]: { riveId: 10, texture: em("tex_outfit_10_traveler") },
        [eb.r.STREAMER_DEFAULT]: { riveId: 3, texture: em("tex_outfit_03_streamer") },
        [eb.r.CAMPER_DEFAULT]: { riveId: 4, texture: em("tex_outfit_04_camper") },
        [eb.r.ATHLETE_DEFAULT]: { riveId: 5, texture: em("tex_outfit_05_athlete") },
        [eb.r.COWPOKE_DEFAULT]: { riveId: 6, texture: em("tex_outfit_06_cowpoke") },
        [eb.r.GOTH_DEFAULT]: { riveId: 7, texture: em("tex_outfit_07_goth") },
        [eb.r.ASTRONAUT_DEFAULT]: { riveId: 8, texture: em("tex_outfit_08_astronaut") },
        [eb.r.JESTER_DEFAULT]: { riveId: 9, texture: em("tex_outfit_09_jester") },
        [eb.r.TRASH_CAN_DEFAULT]: { riveId: 2, texture: em("tex_outfit_02_trash") },
        [eb.r.MAGE_DEFAULT]: { riveId: 11, texture: em("tex_outfit_11_mage") },
        [eb.r.MECH_DEFAULT]: { riveId: 12, texture: em("tex_outfit_12_mech") },
        [eb.r.KNIGHT_DEFAULT]: { riveId: 13, texture: em("tex_outfit_13_knight") },
        [eb.r.MAGICAL_DEFAULT]: { riveId: 14, texture: em("tex_outfit_14_magical") },
        [eb.r.BADDIE_MONOCHROME]: { riveId: 1, texture: em("tex_outfit_01_baddie_monochrome") },
        [eb.r.BADDIE_VIOLET]: { riveId: 1, texture: em("tex_outfit_01_baddie_violet") },
        [eb.r.BADDIE_PASTEL]: { riveId: 1, texture: em("tex_outfit_01_baddie_pastel") },
        [eb.r.BADDIE_SUNSET]: { riveId: 1, texture: em("tex_outfit_01_baddie_sunset") },
        [eb.r.TRAVELER_HAZE]: { riveId: 10, texture: em("tex_outfit_10_traveler_haze") },
        [eb.r.TRAVELER_MOSS]: { riveId: 10, texture: em("tex_outfit_10_traveler_moss") },
        [eb.r.TRAVELER_CHRONO]: { riveId: 10, texture: em("tex_outfit_10_traveler_chrono") },
        [eb.r.TRAVELER_UMBER]: { riveId: 10, texture: em("tex_outfit_10_traveler_umber") },
        [eb.r.STREAMER_FLAMES]: { riveId: 3, texture: em("tex_outfit_03_streamer_flames") },
        [eb.r.STREAMER_STRIPES]: { riveId: 3, texture: em("tex_outfit_03_streamer_stripes") },
        [eb.r.STREAMER_SMILEY]: { riveId: 3, texture: em("tex_outfit_03_streamer_smiley") },
        [eb.r.STREAMER_VINTAGE]: { riveId: 3, texture: em("tex_outfit_03_streamer_vintage") },
        [eb.r.CAMPER_PLAID]: { riveId: 4, texture: em("tex_outfit_04_camper_plaid") },
        [eb.r.CAMPER_SWAMP]: { riveId: 4, texture: em("tex_outfit_04_camper_swamp") },
        [eb.r.CAMPER_GLAMP]: { riveId: 4, texture: em("tex_outfit_04_camper_glamp") },
        [eb.r.CAMPER_AMBER]: { riveId: 4, texture: em("tex_outfit_04_camper_amber") },
        [eb.r.ATHLETE_BLOCKED]: { riveId: 5, texture: em("tex_outfit_05_athlete_blocked") },
        [eb.r.ATHLETE_FADED]: { riveId: 5, texture: em("tex_outfit_05_athlete_faded") },
        [eb.r.ATHLETE_CHECKERED]: { riveId: 5, texture: em("tex_outfit_05_athlete_checkered") },
        [eb.r.ATHLETE_LINED]: { riveId: 5, texture: em("tex_outfit_05_athlete_lined") },
        [eb.r.COWPOKE_ONYX]: { riveId: 6, texture: em("tex_outfit_06_cowpoke_onyx") },
        [eb.r.COWPOKE_STEEL]: { riveId: 6, texture: em("tex_outfit_06_cowpoke_steel") },
        [eb.r.COWPOKE_DENIM]: { riveId: 6, texture: em("tex_outfit_06_cowpoke_denim") },
        [eb.r.COWPOKE_BLUSH]: { riveId: 6, texture: em("tex_outfit_06_cowpoke_blush") },
        [eb.r.GOTH_SIREN]: { riveId: 7, texture: em("tex_outfit_07_goth_siren") },
        [eb.r.GOTH_SERPENT]: { riveId: 7, texture: em("tex_outfit_07_goth_serpent") },
        [eb.r.GOTH_RAVEN]: { riveId: 7, texture: em("tex_outfit_07_goth_raven") },
        [eb.r.GOTH_VAMP]: { riveId: 7, texture: em("tex_outfit_07_goth_vamp") },
        [eb.r.ASTRONAUT_STARDUST]: { riveId: 8, texture: em("tex_outfit_08_astronaut_stardust") },
        [eb.r.ASTRONAUT_MARTIAN]: { riveId: 8, texture: em("tex_outfit_08_astronaut_martian") },
        [eb.r.ASTRONAUT_SOLAR]: { riveId: 8, texture: em("tex_outfit_08_astronaut_solar") },
        [eb.r.ASTRONAUT_COSMIC]: { riveId: 8, texture: em("tex_outfit_08_astronaut_cosmic") },
        [eb.r.JESTER_CONFETTI]: { riveId: 9, texture: em("tex_outfit_09_jester_confetti") },
        [eb.r.JESTER_CARNIVAL]: { riveId: 9, texture: em("tex_outfit_09_jester_carnival") },
        [eb.r.JESTER_SUNRISE]: { riveId: 9, texture: em("tex_outfit_09_jester_sunrise") },
        [eb.r.JESTER_NIGHTFALL]: { riveId: 9, texture: em("tex_outfit_09_jester_nightfall") },
        [eb.r.TRASH_CAN_BLACKOUT]: { riveId: 2, texture: em("tex_outfit_02_trash_blackout") },
        [eb.r.TRASH_CAN_CAUTION]: { riveId: 2, texture: em("tex_outfit_02_trash_caution") },
        [eb.r.TRASH_CAN_BUBBLEGUM]: { riveId: 2, texture: em("tex_outfit_02_trash_bubblegum") },
        [eb.r.TRASH_CAN_TOXIC]: { riveId: 2, texture: em("tex_outfit_02_trash_toxic") },
        [eb.r.MAGE_SHADOW]: { riveId: 11, texture: em("tex_outfit_11_mage_shadow") },
        [eb.r.MAGE_DUSK]: { riveId: 11, texture: em("tex_outfit_11_mage_dusk") },
        [eb.r.MAGE_WILDWOOD]: { riveId: 11, texture: em("tex_outfit_11_mage_wildwood") },
        [eb.r.MAGE_WINTER]: { riveId: 11, texture: em("tex_outfit_11_mage_winter") },
        [eb.r.MECH_AERO]: { riveId: 12, texture: em("tex_outfit_12_mech_aero") },
        [eb.r.MECH_VIPER]: { riveId: 12, texture: em("tex_outfit_12_mech_viper") },
        [eb.r.MECH_ULTRAVIOLET]: { riveId: 12, texture: em("tex_outfit_12_mech_ultraviolet") },
        [eb.r.MECH_SANDSTORM]: { riveId: 12, texture: em("tex_outfit_12_mech_sandstorm") },
        [eb.r.KNIGHT_IRON]: { riveId: 13, texture: em("tex_outfit_13_knight_iron") },
        [eb.r.KNIGHT_RUST]: { riveId: 13, texture: em("tex_outfit_13_knight_rust") },
        [eb.r.KNIGHT_PETAL]: { riveId: 13, texture: em("tex_outfit_13_knight_petal") },
        [eb.r.KNIGHT_GLACIER]: { riveId: 13, texture: em("tex_outfit_13_knight_glacier") },
        [eb.r.MAGICAL_SAPPHIRE]: { riveId: 14, texture: em("tex_outfit_14_magical_sapphire") },
        [eb.r.MAGICAL_AMETHYST]: { riveId: 14, texture: em("tex_outfit_14_magical_amethyst") },
        [eb.r.MAGICAL_FROST]: { riveId: 14, texture: em("tex_outfit_14_magical_frost") },
        [eb.r.MAGICAL_CITRINE]: { riveId: 14, texture: em("tex_outfit_14_magical_citrine") },
    };
var eE = a(835517),
    ej = (((r = {}).SLOT = "slot"), (r.TRAIT = "trait"), (r.LAYOUT = "layout"), (r.ALWAYS = "always"), r);
let eS = /^tex_(aura|base_\d+|outfit)_/,
    eC = /^tex_(headwear|shoes|wearable|face)_(\d+)_/,
    eN = /^tex_face_([a-z]+)_/i,
    eT = {
        tex_env_labNight_bg: ["Desktop"],
        tex_env_labNight_bg_mobileLandscape: ["MobileLandscape"],
        tex_env_labNight_bg_mobilePortrait: ["MobilePortrait"],
        tex_env_labNight_fgLeft: ["Desktop"],
        tex_env_labNight_fgRight: ["Desktop"],
        tex_env_labNight_mgBottom: ["Desktop"],
        tex_env_labNight_mgBottomMobile: ["MobilePortrait", "MobileLandscape"],
        tex_env_labNight_sky: ["Desktop"],
    },
    eR = {
        chill: 1,
        crybaby: 2,
        bored: 3,
        lockedin: 4,
        smitten: 5,
        confused: 6,
        anxious: 7,
        sparkle: 8,
        rage: 9,
        sus: 10,
        spellbound: 11,
        spooked: 12,
        freefall: 13,
        possessed: 14,
        awkward: 15,
    },
    eO = { columns: 1, rows: 1 },
    eM = { columns: 5, rows: 5 },
    ey = { columns: 6, rows: 8 },
    eL = {
        tex_aura_01_blossom: eM,
        tex_aura_02_prism: eM,
        tex_aura_03_shock: eM,
        tex_aura_04_blaze: eM,
        tex_aura_05_fated: eM,
        tex_aura_06_luster: eM,
        tex_aura_07_bubbly: eM,
        tex_aura_08_spooky: eM,
        tex_aura_09_cursed: eM,
        tex_aura_10_magnetic: eM,
        tex_aura_11_radioactive: eM,
        tex_aura_12_elemental: eM,
        tex_aura_13_shimmer: eM,
        tex_aura_14_witchy: eM,
        tex_wireframe_spritesheet: { columns: 12, rows: 6 },
        tex_wearable_10_sword_spritesheet: { columns: 5, rows: 4 },
        tex_wearable_11_deviantTail_smoke_active_spritesheet: ey,
        tex_wearable_11_deviantTail_smoke_idle_spritesheet: ey,
    },
    ek = [1, 1.25, 1.5, 1.75, 2, 3, 4, 5],
    eD = Math.min(...ek),
    eP = Math.max(...ek);
function eU(e, t, a) {
    let r = a ? (e.startsWith("tex_aura_") || "tex_wireframe_spritesheet" === e ? 1 : eD) : t,
        { url: i, width: n, height: s, widthAt1x: c } = e_[e];
    if (null == c) return i;
    let d = 4096 / Math.max(n, s),
        l = Math.min((r * c) / n, d),
        o = d >= 1 && r >= Math.round(n / c);
    if (l >= 1 || o) return i;
    let { columns: u, rows: h } = eL[e] ?? eO,
        f = u * Math.round((n / u) * l),
        b = h * Math.round((s / h) * l);
    return `${i}?width=${f}&height=${b}`;
}
let eG = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14"],
    eH = eG.map((e) => `outfit${e}Image`),
    eF = {
        [C.s9.IDLE]: 0,
        [C.s9.INTRODUCTION]: 1,
        [C.s9.FACE]: 2,
        [C.s9.OUTFIT]: 3,
        [C.s9.HEADWEAR]: 4,
        [C.s9.SHOES]: 5,
        [C.s9.WEARABLE]: 6,
        [C.s9.AURA]: 7,
        [C.s9.ASSEMBLED]: 8,
        [C.s9.FINALIZE]: 8,
        [C.s9.EXIT]: 9,
        [C.s9.SUMMARY]: 8,
    },
    eK = {
        Desktop: {
            gradientTopOpacity: 0,
            gradientTopPosition: 0,
            gradientBottomOpacity: 0,
            gradientBottomPosition: 0,
            gradientLeftOpacity: 100,
            gradientLeftPosition: 100,
            gradientRightOpacity: 0,
            gradientRightPosition: 0,
        },
        MobilePortrait: {
            gradientTopOpacity: 100,
            gradientTopPosition: 45,
            gradientBottomOpacity: 100,
            gradientBottomPosition: 75,
            gradientLeftOpacity: 0,
            gradientLeftPosition: 0,
            gradientRightOpacity: 0,
            gradientRightPosition: 0,
        },
        MobileLandscape: {
            gradientTopOpacity: 100,
            gradientTopPosition: 50,
            gradientBottomOpacity: 100,
            gradientBottomPosition: 30,
            gradientLeftOpacity: 0,
            gradientLeftPosition: 0,
            gradientRightOpacity: 100,
            gradientRightPosition: 100,
        },
    },
    eB = { ...eK.MobilePortrait, gradientTopPosition: 25, gradientBottomPosition: 90 };
var eV = a(722872),
    ez = a(574381);
let eW = "tex_wireframe_spritesheet",
    eq = new Set([1, 9]),
    eY = Object.keys(e_).map((e) => ({
        name: e,
        role: (function (e) {
            if (eS.test(e)) return { type: "slot" };
            let t = eT[e];
            if (null != t) return { type: "layout", layouts: t };
            let a = eC.exec(e);
            if (null != a) return { type: "trait", path: `${a[1]}ID`, riveId: Number(a[2]) };
            let r = eN.exec(e),
                i = null != r ? eR[r[1].toLowerCase()] : void 0;
            return null != i ? { type: "trait", path: "faceID", riveId: i } : { type: "always" };
        })(e),
        swapKey: (0, ez.un)() ? `${e}-${e_[e].riveId}` : e,
    }));
function eX(e) {
    let { faceID: t, headwearID: a, shoesID: r, wearableID: i, chapterID: n, device: s } = e;
    return p.useMemo(() => {
        var e;
        let c;
        return (
            (e = { faceID: t, headwearID: a, shoesID: r, wearableID: i }),
            (c = new Set()),
            eY.forEach((t) => {
                let { name: a, role: r } = t;
                switch (r.type) {
                    case ej.SLOT:
                        break;
                    case ej.TRAIT:
                        e[r.path] === r.riveId && c.add(a);
                        break;
                    case ej.LAYOUT:
                        r.layouts.includes(s) && c.add(a);
                        break;
                    case ej.ALWAYS:
                        (a !== eW || eq.has(n)) && c.add(a);
                }
            }),
            c
        );
    }, [t, a, r, i, n, s]);
}
let eZ = new Set(),
    eQ = { [C.s9.FINALIZE]: new Set([eW]) };
var eJ = a(435558);
let e$ = (0, a(196765).v)(() => ({ hoveredOption: void 0 })),
    e0 = (0, eJ.debounce)((e) => e$.setState({ hoveredOption: e }), 250);
function e1(e) {
    let { hoveredOption: t, isDelayed: a = !1 } = e;
    a ? e0(t) : (e0.cancel(), e$.setState({ hoveredOption: t }));
}
(a(393431), a(532706), a(42231), a(232424), a(949626), a(767709), a(65162));
var e2 = a(735420);
async function e3(e) {
    try {
        let t = await fetch(e);
        if (!t.ok) return null;
        return await (0, e2.decodeImage)(new Uint8Array(await t.arrayBuffer()));
    } catch {
        return null;
    }
}
var e8 = a(168862);
function e7(e) {
    let t,
        a,
        { stage: r, isHidden: n, onExitPlaying: s } = e,
        c = (0, g.bG)([d.A], () => {
            var e, t;
            let a,
                r = d.A.windowSize();
            return (
                (e = r.width),
                (t = r.height),
                (a = Math.max(e / 960, t / 540) * (0, eE.A)()),
                ek.find((e) => e >= a) ?? eP
            );
        }),
        [l, o] = p.useState(c);
    c > l && o(c);
    let h =
            ((t = (0, g.bG)([u.A], () => u.A.selectedCharacterTraits)),
            (a = e$((e) => e.hoveredOption)),
            p.useMemo(() => (null != a ? { ...t, [a.trait]: a.optionId } : t), [t, a])),
        f = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        b = p.useMemo(
            () =>
                (function (e) {
                    let { stage: t, isHidden: a, traits: r, layout: i, textureScale: n, compactAssets: s = !1 } = e,
                        { base: c, shoes: d, outfit: l, face: o, hat: u, wearable: h, aura: f } = (0, H.XI)(r),
                        b = eI[l],
                        p = {};
                    return (
                        eG.forEach((e) => {
                            let t = Number(e) === b?.riveId ? b.texture : ex;
                            p[`outfit${e}Image`] = eU(t.name, n, s);
                        }),
                        {
                            device: i,
                            chapterID: a && t === C.s9.FACE ? eF[C.s9.IDLE] : eF[t],
                            faceID: o,
                            shoesID: d,
                            headwearID: eg[u],
                            wearableID: eA[h],
                            outfitID: b?.riveId ?? 0,
                            auraImage: eU(ev[f].name, n, s),
                            baseColorImage: eU(ew[c].name, n, s),
                            ...("MobilePortrait" === i && t === C.s9.INTRODUCTION ? eB : eK[i]),
                            ...p,
                        }
                    );
                })({ stage: r, isHidden: n, traits: h, layout: "Desktop", textureScale: l }),
            [r, n, h, l],
        ),
        [_, x] = p.useState(null),
        A = _ ?? b,
        v = _ === b,
        w = (function (e) {
            let {
                    visibleDataBinding: t,
                    requestedDataBinding: a,
                    textureScale: r,
                    preloadedTextureNames: i,
                    compactAssets: n,
                } = e,
                s = (function (e) {
                    let { visibleTextureNames: t, requestedTextureNames: a } = e,
                        [r, i] = p.useState(t),
                        [n, s] = p.useState(t);
                    if (t !== n) {
                        s(t);
                        let e = new Set(r);
                        (t.forEach((t) => e.add(t)), i(e));
                    }
                    return (
                        p.useEffect(() => {
                            let e = setTimeout(() => i(t), 600);
                            return () => clearTimeout(e);
                        }, [t]),
                        p.useMemo(() => new Set([...r, ...a]), [r, a])
                    );
                })({ visibleTextureNames: eX(t), requestedTextureNames: eX(a) });
            return p.useMemo(() => {
                var e;
                let t;
                return (
                    (e = new Set([...s, ...i])),
                    (t = {}),
                    eY.forEach((a) => {
                        let { name: i, swapKey: s } = a,
                            c = e.has(i) ? eU(i, r, n) : ex.url;
                        t[s] = { source: { uri: c } };
                    }),
                    t
                );
            }, [s, i, r, n]);
        })({
            visibleDataBinding: A,
            requestedDataBinding: b,
            textureScale: l,
            preloadedTextureNames: (function (e, t) {
                let [a, r] = p.useState(null),
                    i = eQ[e],
                    n = null != i && (e === a || t),
                    s = n ? e : null;
                return (s !== a && r(s), n ? i : eZ);
            })(r, v),
            compactAssets: !1,
        }),
        {
            assetLoader: I,
            onLoad: E,
            textureManager: j,
        } = (function () {
            let e = p.useRef(new Map()),
                [t, a] = p.useState(null),
                r = p.useCallback((t) => !!t.isImage && t.name in e_ && (e.current.set(t.name, t), !0), []);
            return {
                assetLoader: r,
                onLoad: p.useCallback(() => {
                    (a(e.current), (e.current = new Map()));
                }, []),
                textureManager: p.useMemo(
                    () =>
                        null == t
                            ? null
                            : {
                                  load: e3,
                                  swap: (e) => e.forEach((e, a) => t.get(a)?.setRenderImage(e)),
                                  release: (e) => e.forEach((e) => e.unref()),
                              },
                    [t],
                ),
            };
        })(),
        S = p.useRef(null),
        N = p.useRef(n);
    p.useEffect(() => {
        ((N.current = n), n ? S.current?.pause() : S.current?.play());
    }, [n]);
    let T = p.useCallback(() => {
            (E(), N.current && S.current?.pause());
        }, [E]),
        R = (function (e) {
            let { textureManager: t, referencedAssets: a, initialReferencedAssets: r } = e,
                i = p.useRef(new Map()),
                [n, s] = p.useState(r);
            return (
                p.useEffect(() => {
                    i.current = new Map(
                        Object.entries(r ?? {}).map((e) => {
                            let [t, { source: a }] = e;
                            return [t, a.uri];
                        }),
                    );
                }, [t, r]),
                p.useEffect(() => {
                    if (null == t) return;
                    let e = !1;
                    return (
                        (async () => {
                            (await (async function (e) {
                                let { textureManager: t, shownUrls: a, referencedAssets: r, isStale: i } = e,
                                    n = new Map();
                                if (
                                    (Object.entries(r).forEach((e) => {
                                        let [t, { source: r }] = e;
                                        a.get(t) !== r.uri && n.set(t, r.uri);
                                    }),
                                    0 === n.size)
                                )
                                    return;
                                let s = new Map();
                                if (
                                    (await Promise.all(
                                        Array.from(new Set(n.values()), async (e) => {
                                            let a = await t.load(e);
                                            null != a && s.set(e, a);
                                        }),
                                    ),
                                    !i())
                                ) {
                                    let e = new Map();
                                    (n.forEach((t, r) => {
                                        let i = s.get(t);
                                        null != i && (e.set(r, i), a.set(r, t));
                                    }),
                                        t.swap(e));
                                }
                                t.release(Array.from(s.values()));
                            })({ textureManager: t, shownUrls: i.current, referencedAssets: a, isStale: () => e }),
                                e || s(a));
                        })(),
                        () => {
                            e = !0;
                        }
                    );
                }, [t, a]),
                n === a
            );
        })({ textureManager: j, referencedAssets: w }),
        {
            dataBinding: O,
            isOutfitPreloaded: M,
            onDataBindingChange: y,
        } = (function (e) {
            var t;
            let { visibleDataBinding: a, requestedDataBinding: r } = e,
                [i, n] = p.useState({}),
                s = (t = r.outfitID) > 0 ? eH[t - 1] : null,
                c = null != s ? r[s] : void 0,
                d = null == s || a?.[s] === c || i[s] === c,
                l = a ?? r;
            return {
                dataBinding: p.useMemo(() => (null == s || l[s] === c ? l : { ...l, [s]: c }), [l, s, c]),
                isOutfitPreloaded: d,
                onDataBindingChange: p.useMemo(() => {
                    let e = {};
                    return (
                        eH.forEach((t) => {
                            e[t] = (e) => {
                                n((a) => (a[t] === e ? a : { ...a, [t]: e }));
                            };
                        }),
                        e
                    );
                }, []),
            };
        })({ visibleDataBinding: _, requestedDataBinding: b });
    R && M && _ !== b && x(b);
    let L = r === C.s9.EXIT && v;
    p.useEffect(() => {
        L && s();
    }, [L, s]);
    let k = (function (e) {
            let { stage: t, dataBinding: a } = e,
                r = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
                i = t === C.s9.INTRODUCTION && !r,
                [n, s] = p.useState(+!i),
                [c, d] = p.useState(i);
            return (
                i !== c && (d(i), s(+!i)),
                p.useEffect(() => {
                    if (!i) return;
                    let e = Date.now() + 1800,
                        t = requestAnimationFrame(function a() {
                            let r = Math.max(Math.min(Date.now() - e, 1e3), 0);
                            (s((0, eV.easeOutCubic)(r, 0, 1, 1e3)), r >= 1e3 || (t = requestAnimationFrame(a)));
                        });
                    return () => cancelAnimationFrame(t);
                }, [i]),
                p.useMemo(
                    () =>
                        1 === n
                            ? a
                            : {
                                  ...a,
                                  gradientTopOpacity: a.gradientTopOpacity * n,
                                  gradientBottomOpacity: a.gradientBottomOpacity * n,
                                  gradientLeftOpacity: a.gradientLeftOpacity * n,
                                  gradientRightOpacity: a.gradientRightOpacity * n,
                              },
                    [a, n],
                )
            );
        })({ stage: r, dataBinding: O }),
        D = p.useMemo(() => ({ ...k, mobileLift: 0, reducedMotion: f }), [k, f]);
    return (0, i.jsx)("div", {
        role: "img",
        "aria-label": (0, eo.O)(h),
        className: m()(e8.dw, { [e8.RK]: null != _ }),
        children: (0, i.jsx)(el.W, {
            artboard: "AB_Master",
            stateMachine: "SM_Master",
            fit: "layout",
            alignment: "center",
            ref: S,
            assetLoader: I,
            onLoad: T,
            listenOnDocumentBody: !f,
            withReducedMotion: "play",
            dataBinding: D,
            onDataBindingChange: y,
            className: e8.lW,
        }),
    });
}
var e6 = a(840527);
function e9(e) {
    let { stage: t, hiddenBy: a, onExitPlaying: r, className: n, children: s } = e,
        c = a === V.xk.STATS,
        d = a === V.xk.CUSTOMIZATION_ROUTE_CHANGE,
        [l, o] = p.useState(c);
    !c && l && o(!1);
    let u = (c && !l) || d,
        { isMountDelayed: h } = (function (e) {
            let [t, a] = p.useState(e);
            return (
                !e && t && a(!1),
                p.useEffect(() => {
                    if (!t) return;
                    let e = setTimeout(() => a(!1), V.Hp);
                    return () => clearTimeout(e);
                }, [t]),
                { isMountDelayed: t }
            );
        })(c),
        f = (0, es.p0)({ value: t, shouldUpdate: !u }) ?? t,
        b = (0, es.p0)({ value: s, shouldUpdate: !u }),
        _ = (0, es.p0)({ value: a, shouldUpdate: null != a }) === V.xk.CUSTOMIZATION_ROUTE_CHANGE;
    return (0, i.jsxs)(ed, {
        visible: null == a,
        enter: _ ? V.pS : V.T9,
        exit: d ? V.pS : V.R9,
        keepMounted: !0,
        onExitComplete: () => {
            c && o(!0);
        },
        className: n,
        children: [
            (0, i.jsx)("div", {
                className: e6.q,
                children: !h && (0, i.jsx)(e7, { stage: f, isHidden: l, onExitPlaying: r }),
            }),
            null != b && (0, i.jsx)("div", { className: e6.q, children: b }),
        ],
    });
}
function e5(e) {
    let { animatedSrc: t, staticSrc: a, className: r } = e,
        n = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion);
    return (0, i.jsx)("img", { src: n ? a : t, alt: "", className: r });
}
var e4 = a(740281),
    te = a(766089),
    tt = a(767988);
let ta = { animatedSrc: te.A, staticSrc: tt.A };
function tr(e) {
    let { activeRoute: t } = e,
        { animatedSrc: a, staticSrc: r } = (0, g.cf)(
            [u.A],
            () => {
                switch (t) {
                    case C.gr.SUMMARY:
                    case C.gr.SHARE:
                        let e = (0, E.o)(u.A.character),
                            { clydeLogoImage: a, clydeLogoStaticImage: r } = (0, E.j)(e);
                        return { animatedSrc: a, staticSrc: r };
                    default:
                        return ta;
                }
            },
            [t],
        );
    return (0, i.jsx)(e5, { animatedSrc: a, staticSrc: r, className: e4.w });
}
var ti = a(756408);
function tn() {
    let e = p.useRef(null);
    return (
        p.useLayoutEffect(() => {
            let t = e.current;
            null != t && ((t.tabIndex = -1), t.focus({ preventScroll: !0 }));
        }, []),
        e
    );
}
var ts = a(834730),
    tc = a(534514),
    td = a(504736);
function tl(e) {
    let { children: t, className: a, ...r } = e;
    return (0, i.jsx)(ts.E, { ...r, className: m()(td.Q, a), color: "none", children: t });
}
function to(e) {
    let { children: t, className: a, ...r } = e,
        n = tn();
    return (0, i.jsx)(tc.D, { ...r, ref: n, className: m()(td.Q, a), color: "none", children: t });
}
var tu = a(271427);
function th(e) {
    let { children: t, className: a, style: r } = e;
    return (0, i.jsx)(tl, { tag: "span", variant: "mono-md/bold", className: m()(tu.T, a), style: r, children: t });
}
var tf = a(171451),
    tb = a(146587),
    tp = a(383931);
function t_(e) {
    let { percent: t } = e;
    return (0, i.jsx)(th, {
        className: tp.t,
        children: tb.intl.formatToPlainString(tf.default.fOGKA4, { percent: t }),
    });
}
var tm = a(646692);
function tx(e) {
    let { icon: t, value: a, topPercent: r, children: n } = e,
        s = tn(),
        c =
            null != r
                ? tb.intl.formatToPlainString(tf.default.USo6cU, { value: a, label: n, percent: r })
                : tb.intl.formatToPlainString(tf.default["+CCx/D"], { value: a, label: n });
    return (0, i.jsxs)("div", {
        ref: s,
        role: "heading",
        "aria-level": 2,
        children: [
            (0, i.jsxs)("div", {
                className: tm.dJ,
                "aria-hidden": !0,
                children: [
                    null != r && (0, i.jsx)(t_, { percent: r }),
                    (0, i.jsxs)("div", {
                        className: tm.p,
                        children: [
                            (0, i.jsx)(tl, {
                                variant: "heading-xxl/medium",
                                className: tm.Uq,
                                children: a.toLocaleString(tb.intl.currentLocale),
                            }),
                            (0, i.jsxs)("div", {
                                className: tm.Pf,
                                children: [
                                    (0, i.jsx)(t, { size: "xs", color: "currentColor" }),
                                    (0, i.jsx)(tl, { variant: "heading-xs/semibold", className: tm.QK, children: n }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, i.jsx)(v.A, { children: c }),
        ],
    });
}
var tg = a(303453);
let tA = {
    [j.v7.FACE]: tf.default.q8GA6h,
    [j.v7.OUTFIT]: tf.default["xGh/fq"],
    [j.v7.OUTFIT_COLOR]: tf.default.IgiEDV,
    [j.v7.HAT]: tf.default.QqeBEO,
    [j.v7.WEARABLE]: tf.default.l57q3i,
    [j.v7.AURA]: tf.default["fYp+yq"],
    [j.v7.SHOES]: tf.default.BaI4wD,
    [j.v7.BASE]: tf.default.SMXZXX,
};
function tv(e) {
    let { customizationOption: t, earnedCount: a, totalCount: r } = e;
    return (0, i.jsx)(ts.E, {
        variant: "body-md/medium",
        color: "text-subtle",
        className: tg.k,
        children: tb.intl.format(tA[t], {
            earnedCount: a,
            totalCount: r,
            countHook: (e, t) =>
                (0, i.jsx)(tl, { tag: "span", variant: "mono-md/bold", className: tg.U, children: e }, t),
        }),
    });
}
let tw =
    "https://cdn.discordapp.com/assets/content/48cbcb920dfd15e45e7fe3f297ede63a7891cb0eee9fc44f27053d05d2c6b5ca.mp3";
var tI = a(11044),
    tE = a(218546),
    tj = a(646514),
    tS = a(403581),
    tC = a(461872),
    tN = a(559265);
function tT(e) {
    let { rarity: t } = e,
        a = p.useMemo(() => ({ "--custom-checkpoint-rarity-color": Q.Zy[t] }), [t]);
    return t === tE.K.NITRO
        ? (0, i.jsx)(tS.NitroWheelIcon, { size: "custom", color: tj.A.colors.ICON_SUBTLE, className: tN.d7 })
        : (0, i.jsx)("span", { className: tN.oG, style: a });
}
function tR(e) {
    let {
            traitOption: t,
            groupName: a,
            isSelected: r,
            hideRarity: n,
            onSelectOption: s,
            onHoverOption: c,
            disabled: d = !1,
        } = e,
        { trait: l, optionId: o, rarity: u, asset: h, status: f } = t,
        b = f === tC.eP.LOCKED;
    return (0, i.jsxs)("label", {
        className: m()(tN.uK, { [tN.wH]: r, [tN.dv]: (0, j.C5)(t), [tN.xt]: b, [tN.Ns]: f === tC.eP.NITRO_LOCKED }),
        onMouseEnter: () => c(t),
        onFocus: function () {
            c(t);
        },
        children: [
            (0, i.jsx)(v.A, {
                children: (0, i.jsx)("input", {
                    type: "radio",
                    name: a,
                    checked: r,
                    disabled: d,
                    "aria-disabled": d ? void 0 : b,
                    onChange: function () {
                        d || b || s(l, o);
                    },
                    "aria-label": (0, j.v2)(t, { skipRarity: n, skipDescription: !1 }),
                }),
            }),
            null != h && (0, i.jsx)("img", { src: h, alt: "", draggable: !1, className: tN.Sl }),
            !n && null != u && (0, i.jsx)(tT, { rarity: u }),
        ],
    });
}
var tO = a(541170),
    tM = a(974862),
    ty = a(142389),
    tL = a(211235),
    tk = a(230532),
    tD = a(110601),
    tP = a(917970);
function tU(e) {
    let { customizationOption: t, traitOptions: a, selectedOption: r, onSelectOption: n, disabled: s = !1 } = e,
        c = p.useId(),
        d = !(0, j.Ux)(t),
        l = ee(
            "https://cdn.discordapp.com/assets/content/fc5527a1a369d8982c6e6fa588f732c7c5364ff00ddd0cf51646f05ad423af36.mp3",
        ),
        o = ee(tw);
    ((0, Y.Ay)(() => {
        [tM, tP, ty, tL, tD, tk].forEach((e) => (0, tI.N)(e));
    }),
        p.useEffect(() => () => e1({ hoveredOption: void 0 }), [t]));
    let u = p.useCallback(
            (e, t) => {
                (e1({ hoveredOption: void 0 }), o(), n(e, t));
            },
            [n, o],
        ),
        h = p.useCallback(
            (e) => {
                (l(), e1({ hoveredOption: e.optionId !== r?.optionId ? e : void 0, isDelayed: !0 }));
            },
            [l, r],
        );
    return (0, i.jsx)("div", {
        onMouseLeave: () => e1({ hoveredOption: void 0 }),
        children: (0, i.jsx)("div", {
            role: "radiogroup",
            "aria-label": (0, j.cq)(t),
            className: tO.V,
            onBlur: (e) => {
                e.currentTarget.contains(e.relatedTarget) ||
                    e.currentTarget.matches(":hover") ||
                    e1({ hoveredOption: void 0 });
            },
            children: a.map((e) =>
                (0, i.jsx)(
                    tR,
                    {
                        traitOption: e,
                        groupName: c,
                        isSelected: e.optionId === r?.optionId,
                        hideRarity: d,
                        onSelectOption: u,
                        onHoverOption: h,
                        disabled: s,
                    },
                    e.optionId,
                ),
            ),
        }),
    });
}
var tG = a(28863),
    tH = a(793574),
    tF = a(778705),
    tK = a(647093);
function tB(e) {
    let { rarity: t } = e,
        a = p.useMemo(() => ({ "--custom-checkpoint-rarity-background": Q.Zy[t] }), [t]);
    return (0, i.jsx)(th, { className: tK.q, style: a, children: tb.intl.string(Q.iG[t]) });
}
var tV = a(829870);
function tz(e) {
    let { title: t, rarity: a, description: r } = e;
    return (0, i.jsxs)("div", {
        className: tV.z,
        children: [
            (0, i.jsxs)("div", {
                className: tV.D,
                children: [
                    (0, i.jsx)(ts.E, { tag: "div", variant: "heading-sm/semibold", color: "text-strong", children: t }),
                    null != a && (0, i.jsx)(tB, { rarity: a }),
                ],
            }),
            null != r && (0, i.jsx)(ts.E, { variant: "body-md/medium", color: "text-subtle", children: r }),
        ],
    });
}
function tW(e) {
    return e.status !== tC.eP.NITRO_LOCKED
        ? (0, j.Oq)(e)
        : tb.intl.format(tf.default.E6AfCb, {
              subscribeHook: (e, t) =>
                  (0, i.jsx)(
                      tG.Anchor,
                      {
                          onClick: () => (0, tF.A)({ analyticsLocations: [tH.A.CHECKPOINT, tH.A.CHECKPOINT_TRAIT] }),
                          children: e,
                      },
                      t,
                  ),
          });
}
function tq(e) {
    let { customizationOption: t, selectedOption: a } = e,
        r = e$((e) => e.hoveredOption) ?? a;
    return null == r
        ? null
        : (0, i.jsx)(tz, { title: r.getName(), rarity: (0, j.Ux)(t) ? r.rarity : void 0, description: tW(r) });
}
var tY = a(509063);
function tX(e) {
    let { children: t, details: a } = e;
    return (0, i.jsxs)("div", {
        className: tY.Nz,
        children: [
            (0, i.jsx)("div", { className: tY.fF, children: t }),
            null != a && (0, i.jsx)("div", { className: tY.zH, children: a }),
        ],
    });
}
let tZ = [tE.K.ULTRA, tE.K.EPIC, tE.K.RARE, tE.K.COMMON, tE.K.DEFAULT];
var tQ = a(51104);
function tJ(e) {
    let { rarity: t, isSavedOption: a, visibleRarities: r, hasNitroSubscription: i } = e;
    return a
        ? tC.eP.UNLOCKED
        : null == t || r.has(t)
          ? t !== tE.K.NITRO || i
              ? tC.eP.UNLOCKED
              : tC.eP.NITRO_LOCKED
          : tC.eP.LOCKED;
}
function t$(e, t) {
    return e === j.v7.OUTFIT ? (null != t ? (0, H.FA)(t) : void 0) : t;
}
function t0(e) {
    let { customizationOption: t } = e,
        {
            optionIds: a,
            selectedOptionId: r,
            savedOptionId: i,
            onSelectOption: n,
        } = (function (e) {
            let { customizationOption: t, onSelectOption: a } = e,
                r = j.hw[t],
                { selectedOptionId: i, savedOptionId: n } = (0, g.cf)([u.A], () => ({
                    selectedOptionId: t$(t, u.A.selectedCharacterTraits[r]),
                    savedOptionId: t$(t, u.A.character?.[r]),
                })),
                s = p.useCallback(
                    (e, t) => {
                        if (t === i) return;
                        let r = (0, H.$C)(e, t),
                            s = tJ({
                                rarity: r,
                                isSavedOption: n === t,
                                visibleRarities: (0, H.mf)(e, u.A.stats),
                                hasNitroSubscription: (0, G.ki)(U.default.getCurrentUser()),
                            });
                        ((0, f.dw)(e, t, s, r), a(e, t));
                    },
                    [a, n, i],
                );
            return {
                optionIds: (function (e, t) {
                    switch (e) {
                        case j.v7.OUTFIT:
                            return H.ps;
                        case j.v7.OUTFIT_COLOR:
                            return (0, H.wD)(t ?? eb.r.NONE);
                        default:
                            return;
                    }
                })(t, i),
                selectedOptionId: i,
                savedOptionId: n,
                onSelectOption: s,
            };
        })({ customizationOption: t, onSelectOption: o.IB }),
        {
            traitOptions: s,
            availableTraitOptions: c,
            totalCount: d,
            earnedCount: l,
        } = (function (e) {
            let { customizationOption: t, savedOptionId: a, rarityOrder: r, optionIds: i } = e,
                n = (0, g.bG)([u.A], () => u.A.stats),
                s = (0, g.bG)([U.default], () => (0, G.ki)(U.default.getCurrentUser())),
                c = p.useMemo(() => (0, j.p8)(r), [r]);
            return p.useMemo(() => {
                let e = j.hw[t],
                    r = t === j.v7.OUTFIT_COLOR ? tQ.x : tQ.$[e],
                    d = (0, H.mf)(e, n),
                    l = [],
                    o = 0,
                    u = 0;
                for (let t of i ?? H.Rk[e]) {
                    let i = (0, H.$C)(e, t),
                        n = tJ({ rarity: i, isSavedOption: a === t, visibleRarities: d, hasNitroSubscription: s }),
                        c = n === tC.eP.UNLOCKED && (i !== tE.K.NITRO || s);
                    (null != i && o++,
                        null != i && c && u++,
                        l.push({
                            trait: e,
                            optionId: t,
                            asset: H.qM[e][t]?.thumbnail,
                            rarity: i,
                            status: n,
                            getName: () => {
                                let e = r[t];
                                return null != e ? tb.intl.string(e) : "";
                            },
                        }));
                }
                l.sort(c);
                let h = l.filter((e) => {
                    let { status: t } = e;
                    return t !== tC.eP.LOCKED;
                });
                return { traitOptions: l, availableTraitOptions: h, totalCount: o, earnedCount: u };
            }, [t, s, i, c, a, n]);
        })({ customizationOption: t, savedOptionId: i, rarityOrder: Q.FG, optionIds: a }),
        h = p.useMemo(
            () =>
                c.find((e) => {
                    let { optionId: t } = e;
                    return t === r;
                }) ?? c[0],
            [r, c],
        );
    return (
        !(function (e) {
            let { availableTraitOptions: t, selectedOptionId: a, onSelectOption: r, isPaused: i = !1 } = e,
                n = p.useMemo(
                    () =>
                        (function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random,
                                a = e.filter((e) => {
                                    let { status: t, rarity: a } = e;
                                    return t === tC.eP.UNLOCKED && a !== tE.K.NITRO;
                                });
                            for (let e of tZ) {
                                let r = a.filter((t) => t.rarity === e);
                                if (1 === r.length) return r[0];
                                if (r.length > 1) return r[Math.floor(t() * r.length)];
                            }
                            return a[0];
                        })(t),
                    [t],
                ),
                s = t.some((e) => e.optionId === a);
            p.useEffect(() => {
                i || s || (null != n && r(n.trait, n.optionId));
            }, [n, s, r, i]);
        })({ availableTraitOptions: c, selectedOptionId: r, onSelectOption: o.IB }),
        { traitOptions: s, selectedOption: h, totalCount: d, earnedCount: l, onSelectOption: n }
    );
}
function t1(e) {
    let { customizationOption: t } = e,
        {
            traitOptions: a,
            selectedOption: r,
            totalCount: n,
            earnedCount: s,
            onSelectOption: c,
        } = t0({ customizationOption: t });
    return (0, i.jsxs)(tX, {
        details: (0, i.jsx)(tq, { customizationOption: t, selectedOption: r }),
        children: [
            (0, i.jsx)(tv, { customizationOption: t, earnedCount: s, totalCount: n }),
            (0, i.jsx)(tU, { customizationOption: t, traitOptions: a, selectedOption: r, onSelectOption: c }),
        ],
    });
}
var t2 = a(71678);
function t3(e) {
    let { children: t, className: a } = e;
    return (0, i.jsx)("div", { className: m()(t2.n, a), children: t });
}
function t8() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.emojis);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: ti.EmojiSlightlySmilingFaceIcon,
                value: Math.round(e?.numEmojisSent ?? 0),
                topPercent: (0, Z.bD)(e?.numEmojisSentPercentile),
                children: tb.intl.string(tf.default.ZTDCIv),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.SHOES }),
        ],
    });
}
var t7 = a(937383);
function t6(e) {
    let { selectedOption: t } = e,
        a = e$((e) => e.hoveredOption) ?? t;
    return null == a
        ? null
        : (0, i.jsx)(tz, {
              title: (0, i.jsxs)(i.Fragment, {
                  children: [
                      a.getName(),
                      " ",
                      (0, i.jsxs)(ts.E, {
                          tag: "span",
                          variant: "heading-sm/semibold",
                          color: "text-subtle",
                          children: [
                              (0, i.jsx)("span", { "aria-hidden": !0, children: "/ " }),
                              (0, i.jsx)(v.A, { children: ", " }),
                              (0, j.hV)(a.optionId),
                          ],
                      }),
                  ],
              }),
              description: tW(a),
          });
}
function t9(e) {
    let { disabled: t } = e,
        { traitOptions: a, selectedOption: r, onSelectOption: n } = t0({ customizationOption: j.v7.OUTFIT_COLOR });
    return (0, i.jsx)(tX, {
        details: (0, i.jsx)(t6, { selectedOption: r }),
        children: (0, i.jsx)(tU, {
            customizationOption: j.v7.OUTFIT_COLOR,
            traitOptions: a,
            selectedOption: r,
            onSelectOption: n,
            disabled: t,
        }),
    });
}
function t5() {
    return (0, i.jsx)(tX, {
        children: (0, i.jsx)(tz, {
            title: tb.intl.string(tf.default.zsYYN1),
            description: tb.intl.string(tf.default.BkuqWx),
        }),
    });
}
function t4(e) {
    let { lastColorwayIdByOutfitId: t, disabled: a } = e,
        { traitOptions: r, selectedOption: n, onSelectOption: s } = t0({ customizationOption: j.v7.OUTFIT }),
        c = p.useMemo(() => (0, j.G5)(r, t), [t, r]);
    return (0, i.jsx)(tX, {
        details: (0, i.jsx)(tq, { customizationOption: j.v7.OUTFIT, selectedOption: n }),
        children: (0, i.jsx)(tU, {
            customizationOption: j.v7.OUTFIT,
            traitOptions: c,
            selectedOption: n,
            onSelectOption: function (e, a) {
                s(e, t.get(a) ?? a);
            },
            disabled: a,
        }),
    });
}
function ae(e) {
    let { customizationOption: t, disabled: a } = e,
        { traitOptions: r, selectedOption: n, onSelectOption: s } = t0({ customizationOption: t });
    return (0, i.jsx)(tX, {
        details: (0, i.jsx)(tq, { customizationOption: t, selectedOption: n }),
        children: (0, i.jsx)(tU, {
            customizationOption: t,
            traitOptions: r,
            selectedOption: n,
            onSelectOption: s,
            disabled: a,
        }),
    });
}
function at(e) {
    let { customizationOption: t, lastColorwayIdByOutfitId: a, disabled: r } = e;
    switch (t) {
        case j.v7.OUTFIT:
            return (0, i.jsx)(t4, { lastColorwayIdByOutfitId: a, disabled: r });
        case j.v7.OUTFIT_COLOR:
            return (0, i.jsx)(t9, { disabled: r });
        default:
            return (0, i.jsx)(ae, { customizationOption: t, disabled: r });
    }
}
function aa(e) {
    let { id: t, customizationOption: a, disabled: r } = e,
        n = (function () {
            let e = (0, g.bG)([u.A], () => u.A.selectedCharacterTraits[P.V.OUTFIT]),
                [t, a] = p.useState(new Map()),
                r = null != e ? (0, H.FA)(e) : void 0;
            return (null != e && null != r && t.get(r) !== e && a(new Map(t).set(r, e)), t);
        })(),
        s = (0, g.bG)(
            [u.A],
            () => {
                if (a !== j.v7.OUTFIT_COLOR) return !1;
                let e = u.A.selectedCharacterTraits[P.V.OUTFIT];
                return null == e || (0, H.nb)(P.V.OUTFIT, e);
            },
            [a],
        );
    return (0, i.jsx)("div", {
        role: "tabpanel",
        id: t,
        "aria-label": (0, j.cq)(a),
        tabIndex: s ? 0 : void 0,
        className: t7.n,
        children: s
            ? (0, i.jsx)(t5, {})
            : (0, i.jsx)(at, { customizationOption: a, lastColorwayIdByOutfitId: n, disabled: r }),
    });
}
var ar = a(265872),
    ai = a(320448),
    an = a(315710),
    as = a(444927);
let ac = { width: 180, height: 240 },
    ad = { width: 220, height: 293 };
function al(e, t) {
    let { width: a, height: r } = e;
    return {
        "--custom-checkpoint-game-art-width": t,
        "--custom-checkpoint-game-art-height": `calc(var(--custom-checkpoint-game-art-width) * ${r} / ${a})`,
    };
}
let ao = al(ac, "clamp(135px, 17.5vh, 180px)"),
    au = al(ad, "clamp(165px, 21.5vh, 220px)"),
    ah = {
        "--custom-checkpoint-primary": Q.Kr,
        "--custom-checkpoint-dark-cyan": Q.ow,
        "--custom-checkpoint-button-border": Q.ow,
        "--custom-checkpoint-button-shadow": Q.zj,
        "--custom-checkpoint-white": Q.Ve,
        "--custom-checkpoint-guild-card-background": Q.LM,
        "--custom-checkpoint-background-gradient-start": Q.bI,
    };
var af = a(580814);
function ab(e) {
    let {
            menuRef: t,
            options: a,
            activeCustomizationOption: r,
            returnRef: n,
            onSelectOption: s,
            onClose: c,
            focusMenu: d,
            onMouseEnter: l,
            onMouseLeave: o,
        } = e,
        u = p.useRef([]),
        h = (0, as.A)(() => Math.max(a.indexOf(r), 0)),
        [f, b] = p.useState(null);
    function _(e) {
        let t = (e + a.length) % a.length;
        (b(t), u.current[t]?.focus());
    }
    return (
        (0, an.tj)(t, { disable: !d, disableReturn: !0 }),
        p.useEffect(() => {
            d && u.current[h]?.focus();
        }, [h, d]),
        (0, i.jsx)("div", {
            ref: t,
            role: "menu",
            tabIndex: -1,
            "aria-label": tb.intl.string(tf.default.Zl5vPW),
            className: af.MK,
            style: ah,
            onKeyDown: function (e) {
                if ("Escape" === e.key) return;
                e.stopPropagation();
                let t = u.current.indexOf(e.target);
                switch (e.key) {
                    case "ArrowDown":
                        (e.preventDefault(), _(t + 1));
                        break;
                    case "ArrowUp":
                        (e.preventDefault(), _(t - 1));
                        break;
                    case "Home":
                        (e.preventDefault(), _(0));
                        break;
                    case "End":
                        (e.preventDefault(), _(a.length - 1));
                        break;
                    case "Tab":
                        (c(), n.current?.focus());
                }
            },
            onMouseEnter: l,
            onMouseLeave: () => {
                (d || b(null), o?.());
            },
            children: a.map((e, t) =>
                (0, i.jsx)(
                    "button",
                    {
                        ref: (e) => {
                            u.current[t] = e;
                        },
                        type: "button",
                        role: "menuitemradio",
                        "aria-checked": e === r,
                        tabIndex: -1,
                        className: m()(af.AS, { [af.dT]: f === t }),
                        onFocus: () => b(t),
                        onMouseEnter: (e) => {
                            (b(t), d && e.currentTarget.focus());
                        },
                        onClick: () => s(e),
                        children: (0, i.jsx)(ts.E, {
                            tag: "span",
                            variant: "heading-sm/semibold",
                            color: "none",
                            children: (0, j.cq)(e),
                        }),
                    },
                    e,
                ),
            ),
        })
    );
}
var ap = a(421773),
    a_ = a(769909);
function am(e) {
    var t;
    let a,
        {
            activeCustomizationOption: r,
            onSelectOption: n,
            tabIdPrefix: s,
            panelId: c,
            blockedTrait: d,
            disabled: l = !1,
        } = e,
        {
            moreTabRef: o,
            menuRef: u,
            isMoreOptionActive: h,
            moreTabOption: f,
            isMenuOpen: b,
            focusMenu: _,
            openMenu: x,
            closeMenu: g,
            handleRequestClose: A,
            selectMenuOption: w,
            onMouseEnter: I,
            onMouseLeave: E,
        } = (function (e) {
            let { activeCustomizationOption: t, onSelectOption: a, blockedTrait: r, disabled: i } = e,
                n = p.useRef(null),
                s = p.useRef(null),
                c = j.kB.includes(t),
                d = (function (e) {
                    let t = j.kB.includes(e),
                        [a, r] = p.useState(t ? e : null);
                    return (t && a !== e && r(e), a);
                })(t),
                l = i || null != r,
                [o, u] = p.useState(!1),
                {
                    isHovered: h,
                    setIsHovered: f,
                    onMouseEnter: b,
                    onMouseLeave: _,
                    cancelTimers: m,
                } = (0, ap.A)(100, 300);
            function x() {
                (m(), f(!1), u(!1));
            }
            return {
                moreTabRef: n,
                menuRef: s,
                isMoreOptionActive: c,
                moreTabOption: d,
                isMenuOpen: !l && h,
                focusMenu: o,
                openMenu: function () {
                    null != r ? $(r) : i || (m(), u(!0), f(!0));
                },
                closeMenu: x,
                handleRequestClose: function (e, t) {
                    if ("user:escape" !== t) return void x();
                    let a = o || s.current?.contains(s.current.ownerDocument.activeElement);
                    (x(), a && n.current?.focus());
                },
                selectMenuOption: function (e) {
                    (a(e), x(), n.current?.focus());
                },
                onMouseEnter: l ? void 0 : b,
                onMouseLeave: o ? void 0 : _,
            };
        })({ activeCustomizationOption: r, onSelectOption: n, blockedTrait: d, disabled: l }),
        S = h ? "more" : r,
        { tabListRef: C, focusAdjacentTab: N } =
            ((t = [...j.IS, "more"]),
            {
                tabListRef: (a = p.useRef(null)),
                focusAdjacentTab: function (e, r) {
                    let i = (function (e, t, a) {
                        switch (a) {
                            case "Home":
                                return 0;
                            case "End":
                                return t - 1;
                            case "ArrowRight":
                                return (e + 1) % t;
                            default:
                                return (e - 1 + t) % t;
                        }
                    })(t.indexOf(e), t.length, r);
                    return (a.current?.querySelectorAll('[role="tab"]')[i]?.focus(), t[i]);
                },
            }),
        T = p.useId(),
        R = null != d ? T : void 0,
        O = null != f ? (0, j.cq)(f) : null;
    function M(e) {
        null != d ? $(d) : l || (n(e), g());
    }
    function y(e) {
        "more" !== e ? M(e) : null != f && M(f);
    }
    function L(e) {
        "more" === e && (h || null == f) ? x() : y(e);
    }
    function k(e) {
        let t = e === S;
        return {
            id: `${s}-${e}`,
            type: "button",
            role: "tab",
            "aria-selected": t,
            "aria-controls": t ? c : void 0,
            "aria-disabled": null != d,
            "aria-describedby": R,
            disabled: l,
            tabIndex: t ? 0 : -1,
            onClick: () => L(e),
            onKeyDown: (t) =>
                (function (e, t) {
                    switch (e.key) {
                        case "Enter":
                            (e.preventDefault(), e.stopPropagation(), L(t));
                            break;
                        case " ":
                            (e.preventDefault(), e.stopPropagation());
                            break;
                        case "ArrowDown":
                            if ("more" !== t) break;
                            (e.preventDefault(), e.stopPropagation(), x());
                            break;
                        case "Tab":
                            g();
                            break;
                        case "ArrowLeft":
                        case "ArrowRight":
                        case "Home":
                        case "End":
                            (e.preventDefault(), e.stopPropagation(), g(), y(N(t, e.key)));
                    }
                })(t, e),
            onKeyUp: (t) => {
                " " === t.key && (t.preventDefault(), t.stopPropagation(), L(e));
            },
            className: m()(a_.Mf, { [a_.OS]: "more" === e, [a_.vu]: t }),
        };
    }
    return (0, i.jsxs)("div", {
        ref: C,
        role: "tablist",
        "aria-label": tb.intl.string(tf.default.Zl5vPW),
        className: a_.vR,
        children: [
            j.IS.map((e) => {
                let t = (0, j.cq)(e);
                return (0, i.jsx)(
                    "button",
                    {
                        ...k(e),
                        "aria-label": t,
                        children: (0, i.jsx)(ts.E, {
                            tag: "span",
                            variant: "heading-sm/semibold",
                            color: "none",
                            children: t,
                        }),
                    },
                    e,
                );
            }),
            (0, i.jsx)(ar.Y, {
                targetElementRef: o,
                shouldShow: b,
                onRequestOpen: x,
                onRequestClose: A,
                position: "right",
                align: "top",
                spacing: 8,
                renderPopout: () =>
                    (0, i.jsx)(ab, {
                        menuRef: u,
                        options: j.kB,
                        activeCustomizationOption: r,
                        returnRef: o,
                        focusMenu: _,
                        onMouseEnter: I,
                        onMouseLeave: E,
                        onSelectOption: w,
                        onClose: g,
                    }),
                children: (e) =>
                    (0, i.jsxs)("button", {
                        ...e,
                        ...k("more"),
                        ref: o,
                        "aria-label":
                            null != O
                                ? tb.intl.formatToPlainString(tf.default.QX1VPx, { category: O })
                                : tb.intl.string(tf.default.jepsQ6),
                        "aria-haspopup": "menu",
                        "aria-expanded": b,
                        onMouseEnter: I,
                        onMouseLeave: E,
                        children: [
                            (0, i.jsx)(ts.E, {
                                tag: "span",
                                variant: "heading-sm/semibold",
                                color: "none",
                                children: O ?? tb.intl.string(tf.default["iXpQc+"]),
                            }),
                            (0, i.jsx)(ai.ChevronSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
                        ],
                    }),
            }),
            null != d && (0, i.jsx)(v.A, { id: T, children: (0, j.Cz)(d) }),
        ],
    });
}
var ax = a(195464);
function ag() {
    let e = p.useId(),
        t = p.useId(),
        [a, r] = p.useState(j.v7.BASE),
        n = F().find((e) => e === j.hw[a]),
        s = (0, g.bG)([u.A], () => u.A.isSaving),
        c = tn();
    return (0, i.jsxs)(t3, {
        className: ax.nj,
        children: [
            (0, i.jsx)(tc.D, {
                ref: c,
                variant: "heading-xl/medium",
                color: "none",
                className: ax.DD,
                children: tb.intl.string(tf.default["q2nj/Z"]),
            }),
            (0, i.jsxs)("div", {
                className: ax.ho,
                children: [
                    (0, i.jsx)(am, {
                        tabIdPrefix: e,
                        panelId: t,
                        activeCustomizationOption: a,
                        onSelectOption: r,
                        blockedTrait: n,
                        disabled: s,
                    }),
                    (0, i.jsx)(aa, { id: t, customizationOption: a, disabled: s }),
                ],
            }),
        ],
    });
}
var aA = a(81466);
function av() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: aA.CalendarIcon,
                value: Math.round(e?.totalDaysPlayed ?? 0),
                topPercent: (0, Z.bD)(e?.totalDaysPlayedPercentile),
                children: tb.intl.string(tf.default["4N5p4D"]),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.AURA }),
        ],
    });
}
var aw = a(687966);
function aI() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: aw.GameControllerIcon,
                value: Math.round(e?.totalGamesPlayed ?? 0),
                topPercent: (0, Z.bD)(e?.totalGamesPlayedPercentile),
                children: tb.intl.string(tf.default.HM2fjf),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.WEARABLE }),
        ],
    });
}
var aE = a(534890),
    aj = a(186221);
function aS() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.messages);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: aE.ChatIcon,
                value: Math.round(e?.numMessagesSent ?? 0),
                topPercent: (0, Z.bD)(e?.numMessagesSentPercentile),
                children: tb.intl.string(aj.default.wWKySP),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.OUTFIT }),
        ],
    });
}
var aC = a(664121);
function aN() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds[0]);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: aC.ServerIcon,
                value: Math.round(e?.numDaysInteracted ?? 0),
                topPercent: (0, Z.bD)(e?.numDaysInteractedPercentile),
                children: tb.intl.string(tf.default["M+a+t1"]),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.HAT }),
        ],
    });
}
var aT = a(831544);
function aR() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.voice),
        t = Math.round(e?.totalVoiceMinutes ?? 0);
    return (0, i.jsxs)(t3, {
        children: [
            (0, i.jsx)(tx, {
                icon: aT.MicrophoneIcon,
                value: t,
                topPercent: (0, Z.bD)(e?.totalVoiceMinutesPercentile),
                children: tb.intl.string(tf.default["3/T12E"]),
            }),
            (0, i.jsx)(t1, { customizationOption: j.v7.FACE }),
        ],
    });
}
function aO(e) {
    let { route: t } = e;
    switch (t) {
        case C.gr.VOICE_FACE:
            return (0, i.jsx)(aR, {});
        case C.gr.MESSAGES_OUTFIT:
            return (0, i.jsx)(aS, {});
        case C.gr.SERVERS_HEADWEAR:
            return (0, i.jsx)(aN, {});
        case C.gr.EMOJI_SHOES:
            return (0, i.jsx)(t8, {});
        case C.gr.GAMES_WEARABLE:
            return (0, i.jsx)(aI, {});
        case C.gr.GAME_TIME_AURA:
            return (0, i.jsx)(av, {});
        case C.gr.FINALIZE_CHARACTER:
            return (0, i.jsx)(ag, {});
        default:
            return null;
    }
}
var aM = a(358618),
    ay = a(983851),
    aL = a(793920),
    ak = a(893007),
    aD = a(738964);
function aP(e) {
    return `${Math.round(e)}%`;
}
function aU() {
    let { volume: e, isMuted: t } = (0, g.cf)([u.A], () => ({ volume: u.A.volume, isMuted: u.A.isMuted })),
        a = p.useRef(null),
        r = p.useRef(null),
        [n, s] = p.useState(!1),
        [c, d] = p.useState(!1),
        [l, h] = p.useState(!1),
        [f, b] = p.useState(!1),
        _ = p.useRef(null),
        m = p.useRef(!1),
        x = t ? 0 : Math.round(100 * e),
        A = !f && (n || c || l),
        v = 0 === x ? aM.VoiceXIcon : x > 50 ? ay.VoiceNormalIcon : aL.VoiceLowIcon;
    (p.useLayoutEffect(() => {
        null != r.current && (r.current.volume = e);
    }, [e]),
        (0, Y.l0)(() => {
            null != _.current && clearTimeout(_.current);
        }));
    let w = p.useCallback((e) => {
            ((0, o.ls)(e / 100),
                h(!0),
                null != _.current && clearTimeout(_.current),
                (_.current = setTimeout(() => h(!1), 1e3)));
        }, []),
        I = p.useCallback(() => {
            (s(!0), b(!1));
        }, []),
        E = p.useCallback(() => s(!1), []),
        j = p.useCallback((e) => {
            d(!m.current && e.target.matches(":focus-visible"));
        }, []),
        S = p.useCallback(() => {
            ((m.current = !0), d(!1));
        }, []),
        C = p.useCallback(() => {
            ((m.current = !1), d(!0));
        }, []),
        N = p.useCallback(() => {
            s(a.current?.matches(":hover") ?? !1);
        }, []),
        T = p.useCallback((e) => {
            e.currentTarget.contains(e.relatedTarget) || ((m.current = !1), d(!1), b(!1));
        }, []),
        R = p.useCallback(
            (e) => {
                "Escape" === e.key &&
                    A &&
                    (e.preventDefault(),
                    e.stopPropagation(),
                    null != _.current && clearTimeout(_.current),
                    h(!1),
                    b(!0),
                    a.current?.querySelector("button")?.focus());
            },
            [A],
        );
    return (0, i.jsxs)("div", {
        ref: a,
        className: aD.kL,
        onMouseEnter: I,
        onMouseLeave: E,
        onFocus: j,
        onPointerDownCapture: S,
        onBlur: T,
        onKeyDownCapture: C,
        onKeyDown: R,
        children: [
            (0, i.jsx)(en.l, {
                size: "sm",
                className: A ? aD.Gg : void 0,
                "aria-label": tb.intl.string(t ? aj.default.GN0uv6 : aj.default.pjF33X),
                onClick: o.K8,
                children: (0, i.jsx)(v, { size: "xs", color: "currentColor" }),
            }),
            A
                ? (0, i.jsx)("div", {
                      className: aD.xJ,
                      children: (0, i.jsx)(ak.A, {
                          value: x,
                          minValue: 0,
                          maxValue: 100,
                          onChange: w,
                          onChangeEnd: N,
                          formatValue: aP,
                          "aria-label": tb.intl.string(tb.t.xPHVBs),
                      }),
                  })
                : null,
            (0, i.jsx)("audio", {
                ref: r,
                autoPlay: !0,
                loop: !0,
                muted: t,
                children: (0, i.jsx)("source", {
                    src: "https://cdn.discordapp.com/assets/content/d271231f4934992caed169c11586a1da060d37b5fd8804b56666b547f03836bd.mp3",
                }),
            }),
        ],
    });
}
let aG =
        "https://cdn.discordapp.com/assets/content/914f6f5e36c680d00944ba2e6278b45f8b1da722692e101b5986cf7be56c4979.mp3",
    aH =
        "https://cdn.discordapp.com/assets/content/d1dfc8280cfbd578f18728598db893d807d9ece6b511389848b7308c399f07a0.mp3";
var aF = a(477155),
    aK = a(866665),
    aB = a(417270),
    aV = a(935286),
    az = a(405433),
    aW = a(289873),
    aq = a(621466),
    aY = a(192308);
function aX(e, t) {
    let a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    p.useEffect(() => {
        if (!a) return (window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r));
        function r(a) {
            (0, aY.ue)() ||
                (0, aq.vq)(a.target, HTMLTextAreaElement) ||
                (0, aq.vq)(a.target, HTMLInputElement) ||
                (a.key === e && t(a));
        }
    }, [e, t, a]);
}
var aZ = a(652215),
    aQ = a(650583);
function aJ(e) {
    let { source: t, onClick: a, disabled: r = !1 } = e,
        i = ee(t),
        n = p.useRef(!1);
    function s() {
        r || i();
    }
    return {
        playSound: s,
        onPointerDown: function (e) {
            e.button === aZ.hE4.PRIMARY && ((n.current = !0), s());
        },
        onKeyDown: function (e) {
            (e.key === aQ.dh.ENTER || e.key === aQ.dh.SPACE) && ((n.current = !0), e.repeat || s());
        },
        onClickWithSound: function () {
            (n.current || s(), (n.current = !1), a());
        },
    };
}
var a$ = a(753875);
function a0(e) {
    let { "aria-label": t, "aria-describedby": a, icon: r, onClick: n, disabled: s = !1 } = e,
        {
            playSound: c,
            onPointerDown: d,
            onKeyDown: l,
            onClickWithSound: o,
        } = aJ({ source: aG, onClick: n, disabled: s });
    return (
        aX(
            "ArrowLeft",
            function (e) {
                (e.repeat || c(), n());
            },
            s,
        ),
        (0, i.jsx)(en.l, {
            onPointerDown: d,
            onKeyDown: l,
            onClick: o,
            size: "md",
            className: m()(a$.A4, a$.aX),
            "aria-disabled": s,
            "aria-describedby": a,
            "aria-label": t,
            children: (0, i.jsx)(r, { color: "currentColor" }),
        })
    );
}
function a1(e) {
    let {
            "aria-label": t,
            "aria-describedby": a,
            children: r,
            onClick: n,
            size: s,
            className: c,
            disabled: d = !1,
        } = e,
        {
            playSound: l,
            onPointerDown: o,
            onKeyDown: u,
            onClickWithSound: h,
        } = aJ({ source: aH, onClick: n, disabled: d });
    return (
        aX(
            "ArrowRight",
            function (e) {
                (e.repeat || l(), n());
            },
            d,
        ),
        (0, i.jsx)(en.f, {
            onPointerDown: o,
            onKeyDown: u,
            onClick: h,
            size: s,
            className: m()(a$.A4, a$.K2, c),
            "aria-disabled": d,
            "aria-describedby": a,
            "aria-label": t,
            children: r,
        })
    );
}
function a2(e) {
    let { "aria-describedby": t, onClick: a, disabled: r } = e;
    return (0, i.jsx)(a0, {
        "aria-label": tb.intl.string(tb.t["13/7kX"]),
        "aria-describedby": t,
        icon: aF.ArrowSmallLeftIcon,
        onClick: a,
        disabled: r,
    });
}
function a3(e) {
    let { onClick: t } = e,
        { onPointerDown: a, onKeyDown: r, onClickWithSound: n } = aJ({ source: aH, onClick: t });
    return (0, i.jsx)(aK.m, {
        text: tb.intl.string(tf.default.cWdGf9),
        ariaHidden: !0,
        children: (0, i.jsx)(en.l, {
            onPointerDown: a,
            onKeyDown: r,
            onClick: n,
            size: "md",
            className: m()(a$.A4, a$.eZ),
            "aria-label": tb.intl.string(tf.default.cWdGf9),
            children: (0, i.jsx)(aB.RetryIcon, { color: "currentColor" }),
        }),
    });
}
function a8(e) {
    let { "aria-describedby": t, onClick: a, disabled: r } = e;
    return (0, i.jsx)(a1, {
        size: "md",
        "aria-label": tb.intl.string(tb.t.PDTjLN),
        "aria-describedby": t,
        onClick: a,
        disabled: r,
        children: (0, i.jsx)(aV.ArrowSmallRightIcon, { color: "currentColor" }),
    });
}
function a7(e) {
    let { onClick: t, disabled: a } = e;
    return (0, i.jsxs)(a1, {
        size: "custom",
        className: a$.GA,
        "aria-label": tb.intl.string(tb.t.i4jeWR),
        onClick: t,
        disabled: a,
        children: [
            (0, i.jsx)(tl, { variant: "mono-md/normal", className: a$.Pf, children: tb.intl.string(tb.t.i4jeWR) }),
            (0, i.jsx)(aV.ArrowSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
function a6(e) {
    let { onClick: t, disabled: a } = e;
    return (0, i.jsxs)(a1, {
        size: "custom",
        className: m()(a$.GA, a$.Bq),
        "aria-label": tb.intl.string(tb.t.RDE0Sc),
        onClick: t,
        disabled: a,
        children: [
            (0, i.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: a$.Pf,
                children: tb.intl.string(tb.t.RDE0Sc),
            }),
            (0, i.jsx)(az.ShareIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
function a9(e) {
    let { onBack: t, isRouteBlocked: a, isCharacterExiting: r, blockedTraitDescriptionId: n } = e,
        s = (0, g.bG)([u.A], () => u.A.isSaving);
    return (0, i.jsx)(a2, {
        "aria-describedby": n,
        onClick: function () {
            s || t();
        },
        disabled: s || a || r,
    });
}
function a5(e) {
    let { onSaved: t, navigate: a, isRouteBlocked: r, isCharacterExiting: s, blockedTraitDescriptionId: c } = e,
        d = (0, g.bG)([u.A], () => u.A.isSaving),
        l = d || r || s;
    async function h() {
        if (d) return;
        let e = (0, H.XI)(u.A.selectedCharacterTraits);
        (await (0, o.yE)(e)) ? t() : (0, n.P0)({ text: tb.intl.string(tb.t.fEptJP), variant: "critical" });
    }
    function f() {
        a(h);
    }
    let {
        playSound: b,
        onPointerDown: p,
        onKeyDown: _,
        onClickWithSound: x,
    } = aJ({
        source: "https://cdn.discordapp.com/assets/content/1514d999969512ff06ade75018213676ebaf3698af26c0b1b7d3243ec480f920.mp3",
        onClick: f,
        disabled: l,
    });
    return (
        aX(
            "ArrowRight",
            function (e) {
                (e.repeat || b(), f());
            },
            l,
        ),
        (0, i.jsxs)(en.f, {
            onPointerDown: p,
            onKeyDown: _,
            onClick: x,
            size: "custom",
            className: m()(a$.A4, a$.K2, a$.GA),
            "aria-disabled": l,
            "aria-describedby": c,
            "aria-label": tb.intl.string(tb.t["R3BPH+"]),
            children: [
                (0, i.jsx)(ts.E, {
                    variant: "mono-md/normal",
                    color: "none",
                    className: a$.Pf,
                    children: tb.intl.string(tb.t["R3BPH+"]),
                }),
                d
                    ? (0, i.jsx)(aW.y, { type: aW.t.SPINNING_CIRCLE_SIMPLE, className: a$.u1, itemClassName: a$.$N })
                    : (0, i.jsx)(aV.ArrowSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
            ],
        })
    );
}
function a4(e) {
    let {
            activeRoute: t,
            blockedTrait: a,
            blockedTraitDescriptionId: r,
            isCharacterExiting: n,
            isLastRoute: s,
            onBack: c,
            onNext: d,
            onCharacterSaved: l,
            onReplay: o,
        } = e,
        u = null != a,
        h = p.useMemo(() => (0, eJ.throttle)((e) => e(), 500, { trailing: !1 }), []);
    function f(e) {
        null != a ? $(a) : h(e);
    }
    switch (t) {
        case C.gr.HOME:
            return null;
        case C.gr.FINALIZE_CHARACTER:
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(a9, {
                        onBack: () => f(c),
                        isRouteBlocked: u,
                        isCharacterExiting: n,
                        blockedTraitDescriptionId: r,
                    }),
                    (0, i.jsx)(a5, {
                        onSaved: l,
                        navigate: f,
                        isRouteBlocked: u,
                        isCharacterExiting: n,
                        blockedTraitDescriptionId: r,
                    }),
                ],
            });
        case C.gr.SUMMARY:
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(a2, { onClick: () => h(c) }),
                    (0, i.jsx)(a3, { onClick: () => h(o) }),
                    s ? (0, i.jsx)(a7, { onClick: () => h(d) }) : (0, i.jsx)(a6, { onClick: () => h(d) }),
                ],
            });
        case C.gr.SHARE:
            return (0, i.jsxs)(i.Fragment, {
                children: [(0, i.jsx)(a2, { onClick: () => h(c) }), (0, i.jsx)(a7, { onClick: () => h(d) })],
            });
        default:
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(a2, { "aria-describedby": r, onClick: () => f(c), disabled: u }),
                    (0, i.jsx)(a8, { "aria-describedby": r, onClick: () => f(d), disabled: u }),
                ],
            });
    }
}
function re(e) {
    return (0, i.jsx)(ed, {
        visible: !e.isCharacterExiting,
        enter: V.I7,
        exit: V.T5,
        keepMounted: !0,
        children: (0, i.jsx)(a4, { ...e }),
    });
}
function rt(e) {
    let { className: t } = e;
    return (0, i.jsx)(e5, {
        animatedSrc:
            "https://cdn.discordapp.com/assets/content/02e9ae4cdbec0b2adef22c9a5659f5c7340e399cc8932e8af6d41e62a37644ae.png",
        staticSrc:
            "https://cdn.discordapp.com/assets/content/f08be0abd0d224b5f7e1e5d6c1ef8e4d24cddcb712e2c624dcc6ea3d136818d5.png",
        className: t,
    });
}
var ra = a(771639);
let rr = { "--custom-checkpoint-screen-vertical-inset": "88px" };
function ri(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: ra.n, style: rr, children: t });
}
var rn = a(639331);
let rs = {
    "--custom-checkpoint-intro-fade-in-delay": "1800ms",
    "--custom-checkpoint-intro-fade-in-duration": "1000ms",
};
function rc() {
    let e = (0, g.bG)([u.A], () => u.A.fetchState !== u.T.SUCCESS || null != u.A.stats),
        t = tn();
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: rn.Qs,
            style: rs,
            children: [
                (0, i.jsxs)("div", {
                    ref: t,
                    className: rn.Ok,
                    role: "heading",
                    "aria-level": 2,
                    children: ["2026", !e && (0, i.jsx)(rt, { className: rn.gi })],
                }),
                (0, i.jsxs)("div", {
                    className: rn.eH,
                    children: [
                        (0, i.jsx)(tl, {
                            tag: "p",
                            variant: "heading-xl/medium",
                            children: tb.intl.string(e ? tf.default["7YmUVu"] : tf.default["Fyr+NW"]),
                        }),
                        !e &&
                            (0, i.jsx)(tl, {
                                tag: "p",
                                variant: "heading-xl/medium",
                                children: tb.intl.string(tf.default["2GRr6H"]),
                            }),
                    ],
                }),
            ],
        }),
    });
}
(a(134528), a(947204));
var rd = a(675970),
    rl = a(559106),
    ro = a(366056),
    ru = a(878358),
    rh = a(142617),
    rf = a(819648),
    rb = a(292801),
    rp = a(155718),
    r_ = a(294454),
    rm = a(489414),
    rx = a(383233),
    rg = a(557716);
function rA(e) {
    let { cardType: t, checkpointData: a } = e,
        {
            onPointerDown: r,
            onKeyDown: s,
            onClickWithSound: c,
        } = aJ({
            source: aH,
            onClick: function () {
                (0, r_.fO)({
                    message: new rx.Ay({
                        content: "",
                        components: [{ type: rp.I5.CHECKPOINT_CARD, id: (0, rm.X1)(0), checkpointData: a }],
                    }),
                    source: "checkpoint",
                    customSendHandler: async (e, a, r) => {
                        let { withMessage: i } = a;
                        r(!0);
                        try {
                            (await (0, o.jA)(e, i ?? "", t),
                                (0, f.Pe)(t),
                                (0, r_.Be)(),
                                (0, n.P0)({ text: tb.intl.string(tb.t.kwmYkt), variant: "success" }));
                        } catch {
                            (0, n.P0)({ text: tb.intl.string(tb.t.iufib1), variant: "critical" });
                        } finally {
                            r(!1);
                        }
                    },
                });
            },
        });
    return (0, i.jsxs)(en.f, {
        onPointerDown: r,
        onKeyDown: s,
        onClick: c,
        size: "custom",
        className: rg.s,
        "aria-label": tb.intl.string(tb.t.I3ltXO),
        children: [
            (0, i.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: rg.R,
                children: tb.intl.string(tb.t.I3ltXO),
            }),
            (0, i.jsx)(rb.ArrowAngleRightUpIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
var rv = a(32880),
    rw = a(288610),
    rI = a(564218);
let rE = rf.So / 224;
function rj(e) {
    let { checkpointData: t, generateImageRef: a, rejectImage: r } = e,
        n = p.useRef(null);
    return (
        p.useEffect(() => {
            let e = n.current;
            if (null == e) return;
            let t = !1;
            return (
                !(async function (e) {
                    try {
                        await (async function (e) {
                            let t = Promise.allSettled(Array.from(e.querySelectorAll("img")).map((e) => e.decode()));
                            await Promise.race([t, new Promise((e) => setTimeout(e, 5e3))]);
                            for (let t = 0; t < 120 && null != e.querySelector("[inert]"); t++)
                                await new Promise((e) => requestAnimationFrame(e));
                            if (
                                Array.from(e.querySelectorAll("[data-composite-image] img")).some(
                                    (e) => "visible" !== getComputedStyle(e).visibility,
                                )
                            )
                                throw Error("Checkpoint character did not load");
                        })(e);
                    } catch (e) {
                        t || r(e);
                        return;
                    }
                    t || a(e);
                })(e),
                () => {
                    t = !0;
                }
            );
        }, [a, r]),
        (0, i.jsx)("div", { ref: n, children: (0, i.jsx)(ru.A, { checkpointData: t, scale: rE, animate: !1 }) })
    );
}
var rS = a(892828);
function rC(e) {
    let { cardType: t, checkpointData: a } = e,
        { isSaving: r, saveCardImage: s } = (function (e) {
            let { generatingImage: t, generateImage: a } = (0, rw.R)({
                renderComponent: (t) => (0, i.jsx)(rj, { ...t, checkpointData: e }),
                imageOptions: { scale: rE, dpr: 1, placeholders: !1 },
            });
            return {
                isSaving: t,
                saveCardImage: async function () {
                    try {
                        let e = await a();
                        await (0, rI.H)(e, "checkpoint.png");
                    } catch {
                        (0, n.P0)({ text: tb.intl.string(tb.t["8Ve/S0"]), variant: "critical" });
                    }
                },
            };
        })(a),
        {
            onPointerDown: c,
            onKeyDown: d,
            onClickWithSound: l,
        } = aJ({
            source: tw,
            onClick: function () {
                r || ((0, f.GM)(t), s());
            },
            disabled: r,
        });
    return (0, i.jsxs)(en.f, {
        onPointerDown: c,
        onKeyDown: d,
        onClick: l,
        size: "custom",
        className: rS.UN,
        "aria-label": tb.intl.string(tb.t["R3BPH+"]),
        "aria-disabled": r,
        "aria-busy": r,
        children: [
            (0, i.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: rS.Pf,
                children: tb.intl.string(tb.t["R3BPH+"]),
            }),
            r
                ? (0, i.jsx)(aW.y, { type: aW.t.SPINNING_CIRCLE_SIMPLE, className: rS.u1, itemClassName: rS.$N })
                : (0, i.jsx)(rv.DownloadIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
var rN = a(677059);
function rT(e) {
    let { children: t } = e;
    return (0, i.jsx)(tl, { variant: "heading-xxl/medium", className: rN.h, children: t });
}
function rR(e) {
    let { accessibilityLabel: t, className: a, children: r, ref: n } = e;
    return (0, i.jsxs)("div", {
        ref: n,
        role: "heading",
        "aria-level": 2,
        children: [
            (0, i.jsx)("div", { className: a, "aria-hidden": !0, children: r }),
            (0, i.jsx)(v.A, { children: t }),
        ],
    });
}
var rO = a(100391);
function rM(e) {
    let { icon: t, children: a } = e;
    return (0, i.jsxs)("div", {
        className: rO.D,
        children: [
            (0, i.jsx)(t, { size: "md", color: "currentColor" }),
            (0, i.jsx)(tl, { variant: "heading-lg/semibold", className: rO.Q, children: a }),
        ],
    });
}
function ry(e) {
    let { icon: t, children: a } = e;
    return (0, i.jsxs)("div", {
        className: rO.D,
        children: [
            (0, i.jsx)(t, { size: "md", color: "currentColor" }),
            (0, i.jsx)(to, { variant: "heading-lg/semibold", className: rO.Q, children: a }),
        ],
    });
}
var rL = a(456410);
function rk(e) {
    let { name: t, label: a, checked: r, onSelect: n, children: s } = e;
    return (0, i.jsx)(rl.vN, {
        within: !0,
        children: (0, i.jsxs)("label", {
            className: m()(rL.uK, { [rL.KD]: r }),
            children: [
                (0, i.jsx)(v.A, {
                    children: (0, i.jsx)("input", { type: "radio", name: t, checked: r, onChange: n, "aria-label": a }),
                }),
                r ? (0, i.jsx)("div", { className: rL.Gt, "aria-hidden": !0 }) : null,
                (0, i.jsx)("div", { className: rL.Nr, "aria-hidden": !0, children: s }),
            ],
        }),
    });
}
function rD() {
    let e = (0, g.bG)([u.A], () => u.A.character),
        t = (0, g.bG)([u.A], () => u.A.stats),
        a = p.useId(),
        r = tn(),
        n = p.useMemo(
            () =>
                (null != e && null != t
                    ? [rd.Q.CHARACTER_ONLY, rd.Q.DEFAULT, rd.Q.STATS_ONLY]
                    : null != t
                      ? [rd.Q.STATS_ONLY]
                      : []
                ).map((a) => ({ cardType: a, checkpointData: (0, rf.Go)(a, e, t) })),
            [e, t],
        ),
        [s, c] = p.useState(
            () =>
                (
                    n.find((e) => {
                        let { cardType: t } = e;
                        return t === rd.Q.DEFAULT;
                    }) ?? n.at(0)
                )?.cardType,
        ),
        d = n.find((e) => {
            let { cardType: t } = e;
            return t === s;
        }),
        l = (0, rh.B3)("checkpoint_share_screen"),
        o = ee(tw);
    return null == d
        ? null
        : (0, i.jsx)(ri, {
              children: (0, i.jsxs)("div", {
                  className: rL.uM,
                  children: [
                      (0, i.jsxs)("div", {
                          className: rL.wx,
                          children: [
                              (0, i.jsxs)(rR, {
                                  ref: r,
                                  className: rL.R_,
                                  accessibilityLabel: tb.intl.string(tf.default.P5zyko),
                                  children: [
                                      (0, i.jsx)(rM, {
                                          icon: ro.ExperimentalCheckpointIcon,
                                          children: tb.intl.string(aj.default.ir6nEQ),
                                      }),
                                      (0, i.jsx)(tl, {
                                          variant: "display-lg",
                                          className: rL.Vy,
                                          children: tb.intl.string(tb.t.RDE0Sc),
                                      }),
                                  ],
                              }),
                              (0, i.jsx)("div", {
                                  className: rL.h_,
                                  children: (0, i.jsx)(rT, { children: tb.intl.string(tf.default.KXDPot) }),
                              }),
                          ],
                      }),
                      (0, i.jsx)("div", {
                          role: "radiogroup",
                          "aria-label": tb.intl.string(tf.default.KXDPot),
                          className: rL.kR,
                          children: n.map((e) => {
                              let { cardType: t, checkpointData: r } = e;
                              return (0, i.jsx)(
                                  rk,
                                  {
                                      name: a,
                                      label: (function (e) {
                                          switch (e) {
                                              case rd.Q.CHARACTER_ONLY:
                                                  return tb.intl.string(tf.default.tUU3fe);
                                              case rd.Q.DEFAULT:
                                                  return tb.intl.string(tf.default.DZQzJn);
                                              case rd.Q.STATS_ONLY:
                                                  return tb.intl.string(tf.default.e2UHGT);
                                          }
                                      })(t),
                                      checked: t === d.cardType,
                                      onSelect: () => {
                                          (o(), c(t));
                                      },
                                      children: (0, i.jsx)(ru.A, { checkpointData: r }),
                                  },
                                  t,
                              );
                          }),
                      }),
                      (0, i.jsxs)("div", {
                          className: rL.o1,
                          children: [
                              (0, i.jsx)(rA, { cardType: d.cardType, checkpointData: d.checkpointData }),
                              l ? (0, i.jsx)(rC, { cardType: d.cardType, checkpointData: d.checkpointData }) : null,
                          ],
                      }),
                  ],
              }),
          });
}
var rP = a(206701),
    rU = a(782134),
    rG = a(998304),
    rH = a(975571),
    rF = a(427262),
    rK = a(438389);
let rB = (0, rG.j5)(Q.Kr);
function rV(e) {
    let { onStart: t } = e,
        a = (0, g.bG)([U.default], () => U.default.getCurrentUser()),
        r = (0, rF.tx)(a),
        n = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        { playSound: s, onPointerDown: c, onKeyDown: d, onClickWithSound: l } = aJ({ source: aH, onClick: t });
    return (
        aX("ArrowRight", function (e) {
            (e.repeat || s(), t());
        }),
        (0, i.jsxs)(ri, {
            children: [
                (0, i.jsxs)("div", {
                    className: rK.Qs,
                    children: [
                        (0, i.jsxs)("div", {
                            className: rK.wx,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: rK.Qq,
                                    children: [
                                        (0, i.jsx)(to, {
                                            variant: "display-lg",
                                            className: rK.DD,
                                            children: tb.intl.string(aj.default["CdU/PF"]),
                                        }),
                                        (0, i.jsx)(tl, {
                                            variant: "heading-xxl/medium",
                                            children: tb.intl.formatToPlainString(tf.default.xhZ23b, { username: r }),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)("div", {
                                    className: rK.CB,
                                    children: (0, i.jsx)(rP.U, {
                                        artboard: "Entry",
                                        className: rK.lW,
                                        fit: "contain",
                                        withReducedMotion: "short-loop",
                                        dataBinding: { iconColor: rB, reducedMotion: n },
                                    }),
                                }),
                            ],
                        }),
                        (0, i.jsxs)(en.f, {
                            onPointerDown: c,
                            onKeyDown: d,
                            onClick: l,
                            size: "custom",
                            className: rK.ni,
                            "aria-label": tb.intl.string(tb.t.I0v0Qv),
                            children: [
                                (0, i.jsx)(rU.PlayIcon, { size: "refresh_sm", color: "currentColor" }),
                                (0, i.jsx)(tl, {
                                    variant: "mono-md/normal",
                                    className: rK.qK,
                                    children: tb.intl.string(tb.t.I0v0Qv),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, i.jsxs)("div", {
                    className: rK.qr,
                    children: [
                        (0, i.jsx)(tl, {
                            variant: "body-sm/medium",
                            className: rK.ed,
                            children: tb.intl.format(tf.default.hcNhyq, {
                                learnMoreHook: (e, t) =>
                                    (0, i.jsx)(
                                        tG.Anchor,
                                        {
                                            className: rK.nf,
                                            href: rH.A.getArticleURL(aZ.MVz.CHECKPOINT),
                                            useDefaultUnderlineStyles: !1,
                                            children: e,
                                        },
                                        t,
                                    ),
                            }),
                        }),
                        (0, i.jsx)(tl, {
                            variant: "body-md/medium",
                            className: rK.al,
                            children: tb.intl.format(aj.default.g476ZL, { name: "Exyl" }),
                        }),
                    ],
                }),
            ],
        })
    );
}
var rz = a(565645),
    rW = a(141881);
function rq(e) {
    let { children: t } = e;
    return (0, i.jsx)(th, { className: rW.l, children: t });
}
var rY = a(765671),
    rX = a(673247),
    rZ = a(406956);
let rQ = (0, rG.j5)(Q.Kr);
function rJ(e) {
    let { value: t, alignment: a = "left", className: r } = e,
        n = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        [s, c] = p.useState(0),
        { isLoaded: d, onLoad: l } = (function () {
            let [e, t] = p.useState(!1);
            return { isLoaded: e, onLoad: p.useCallback(() => t(!0), []) };
        })(),
        o = n ? t : s;
    p.useEffect(() => {
        if (n || !d) return;
        let e = performance.now(),
            a = requestAnimationFrame(function r(i) {
                let n = Math.min((i - e) / 500, 1);
                (c(Math.round(t * n)), n < 1 && (a = requestAnimationFrame(r)));
            });
        return () => cancelAnimationFrame(a);
    }, [t, n, d]);
    let u = t.toLocaleString(tb.intl.currentLocale),
        h = o.toLocaleString(tb.intl.currentLocale);
    return (0, i.jsxs)("div", {
        className: m()(rZ.lY, { [rZ.F]: "center" === a }, r),
        children: [
            (0, i.jsx)("div", { className: rZ.VL, children: u }),
            (0, i.jsx)(rX.j, {
                className: rZ.lW,
                fit: "layout",
                withReducedMotion: "short-loop",
                dataBinding: { DisplayValueString: h, TextColor: rQ },
                onLoad: l,
            }),
            (0, i.jsx)(v.A, { children: u }),
        ],
    });
}
var r$ = a(434911);
let r0 = 256 / 190,
    r1 = (200 * 0.6125) / (138 / 190);
function r2(e) {
    let { value: t, scale: a, fullSizeTextRef: r } = e;
    return (0, i.jsxs)("div", {
        className: r$.ai,
        style: { height: 200 * a },
        children: [
            (0, i.jsx)("span", {
                ref: r,
                className: m()(r$.Qq, r$.xP),
                children: t.toLocaleString(tb.intl.currentLocale),
            }),
            (0, i.jsx)(rJ, { value: t }),
        ],
    });
}
function r3(e) {
    let { value: t } = e,
        { ref: a, width: r } = (0, rY.Ay)(),
        { ref: n, width: s } = (0, rY.Ay)(),
        c = null != r && null != s ? Math.min(1, Math.max((r - 8) / (s + r1 * r0), (r - 8 - 112 * r0) / s)) : 1,
        d = Math.min(112, r1 * c),
        l = p.useMemo(
            () => ({ "--custom-checkpoint-globe-width": `${d * r0}px`, "--custom-checkpoint-globe-height": `${d}px` }),
            [d],
        );
    return (0, i.jsxs)("div", {
        ref: a,
        className: r$.dJ,
        style: l,
        children: [
            "number" == typeof t
                ? (0, i.jsx)(r2, { value: t, scale: c, fullSizeTextRef: n })
                : (0, i.jsx)(tl, { variant: "heading-xxl/medium", className: r$.Qq, children: t }),
            (0, i.jsx)(rt, { className: r$.gi }),
        ],
    });
}
var r8 = a(445199),
    r7 = a(205524),
    r6 = a(690521),
    r9 = a(152321);
let r5 = [0, 0, 2],
    r4 = [0, 1, 0],
    ie = [0, 0, 0],
    it = `
attribute vec4 a_position;
attribute vec2 a_texcoord;
uniform mat4 u_normalMatrix;
attribute vec3 a_vertexNormal;

uniform mat4 u_matrix;

varying vec2 v_texcoord;
varying highp vec3 v_lighting;

void main() {
  // Multiply the position by the matrix.
  gl_Position = u_matrix * a_position;

  // Pass the texcoord to the fragment shader.
  v_texcoord = a_texcoord;

  highp vec3 ambientLight = vec3(0.4, 0.4, 0.4);
  highp vec3 directionalLightColor = vec3(0.6, 0.6, 0.6);
  highp vec3 directionalVector = normalize(vec3(0.0, 0.0, 1.0));

  highp vec4 transformedNormal = u_normalMatrix * vec4(a_vertexNormal, 0.0);

  highp float directional = max(dot(transformedNormal.xyz, directionalVector), 0.0);
  v_lighting = ambientLight + (directionalLightColor * directional);
}
`,
    ia = `
precision mediump float;

varying vec2 v_texcoord;
varying highp vec3 v_lighting;

uniform sampler2D u_texture;

void main() {
  highp vec4 texelColor = texture2D(u_texture, v_texcoord);
  gl_FragColor = vec4(texelColor.rgb * v_lighting, texelColor.a);
}
`,
    ir = [
        -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5,
        -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, 0.5, -0.5, 0.5, -0.5, -0.5,
        0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, -0.5,
        -0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5,
        -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, 0.5,
        -0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5,
    ],
    ii = [
        0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0,
        1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0,
    ],
    is = [
        0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,
        1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,
        -1, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,
        1, 0, 0,
    ];
function ic(e) {
    let t,
        { emoji: a } = e,
        [r, n] = p.useState(null),
        [s, c] = p.useState(null),
        d = p.useRef(new Image()),
        [l, o] = p.useState(null),
        [u, h] = p.useState(!1),
        f = p.useRef(0),
        b = p.useRef(0),
        _ = p.useRef(45),
        x = p.useRef(45),
        A = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        v = 70 * !A,
        w = 40 * !A,
        I = p.useRef(v),
        E = p.useRef(w),
        j = p.useRef(!1),
        S = p.useRef(0),
        C = p.useRef(0);
    ((t = p.useRef(null)),
        p.useEffect(() => {
            if (null == t.current || null == s) return;
            let e = t.current,
                a = e.createTexture();
            return (
                e.bindTexture(e.TEXTURE_2D, a),
                e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, s),
                e.generateMipmap(e.TEXTURE_2D),
                () => e.deleteTexture(a)
            );
        }, [s, l]),
        p.useEffect(() => {
            let e,
                a = 0,
                i = r?.getContext("webgl");
            if (null == i || null == r || null == s) return;
            t.current = i;
            let n = i.createShader(i.VERTEX_SHADER),
                c = i.createShader(i.FRAGMENT_SHADER);
            if (null == n || null == c) return;
            if (
                (i.shaderSource(n, it),
                i.shaderSource(c, ia),
                i.compileShader(n),
                !i.getShaderParameter(n, i.COMPILE_STATUS))
            )
                return void console.error("ERROR compiling vertex shader!", i.getShaderInfoLog(n));
            if ((i.compileShader(c), !i.getShaderParameter(c, i.COMPILE_STATUS)))
                return void console.error("ERROR compiling fragment shader!", i.getShaderInfoLog(c));
            let d = i.createProgram();
            if (
                (i.attachShader(d, n), i.attachShader(d, c), i.linkProgram(d), !i.getProgramParameter(d, i.LINK_STATUS))
            )
                return void console.error("ERROR linking program!", i.getProgramInfoLog(d));
            if ((i.validateProgram(d), !i.getProgramParameter(d, i.VALIDATE_STATUS)))
                return void console.error("ERROR validating program!", i.getProgramInfoLog(d));
            let l = i.getAttribLocation(d, "a_position"),
                o = i.getAttribLocation(d, "a_texcoord"),
                u = i.getUniformLocation(d, "u_matrix"),
                h = i.getUniformLocation(d, "u_texture"),
                f = i.getAttribLocation(d, "a_vertexNormal"),
                b = i.getUniformLocation(d, "u_normalMatrix"),
                p = i.createBuffer();
            (i.bindBuffer(i.ARRAY_BUFFER, p),
                i.bufferData(i.ARRAY_BUFFER, new Float32Array(is), i.STATIC_DRAW),
                i.vertexAttribPointer(f, 3, i.FLOAT, !1, 0, 0),
                i.enableVertexAttribArray(f));
            let m = i.createBuffer();
            (i.bindBuffer(i.ARRAY_BUFFER, m),
                (e = new Float32Array(ir)),
                i.bufferData(i.ARRAY_BUFFER, e, i.STATIC_DRAW));
            let g = i.createBuffer();
            (i.bindBuffer(i.ARRAY_BUFFER, g), i.bufferData(i.ARRAY_BUFFER, new Float32Array(ii), i.STATIC_DRAW));
            let A = r8.DF(60);
            return (
                (a = requestAnimationFrame(function e() {
                    let t, n;
                    if (null == i || null == r) return;
                    ((t = Math.round(r.clientWidth * window.devicePixelRatio)),
                        (n = Math.round(r.clientHeight * window.devicePixelRatio)),
                        t > 0 && n > 0 && (r.width !== t || r.height !== n) && ((r.width = t), (r.height = n)),
                        i.viewport(0, 0, i.canvas.width, i.canvas.height),
                        i.enable(i.CULL_FACE),
                        i.enable(i.DEPTH_TEST));
                    let s = r8.DF(_.current),
                        c = r8.DF(x.current);
                    (i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT),
                        i.useProgram(d),
                        i.enableVertexAttribArray(l),
                        i.bindBuffer(i.ARRAY_BUFFER, m),
                        i.vertexAttribPointer(l, 3, i.FLOAT, !1, 0, 0),
                        i.enableVertexAttribArray(o),
                        i.bindBuffer(i.ARRAY_BUFFER, g),
                        i.vertexAttribPointer(o, 2, i.FLOAT, !1, 0, 0));
                    let f = r.clientWidth / r.clientHeight,
                        p = r7.fN(r7.vt(), A, f, 1, 2e3),
                        v = r7.t5(r7.vt(), r5, ie, r4),
                        w = r7.lw(r7.vt(), p, v),
                        I = r7.vt();
                    (r7.eL(I, I, s), r7.Z8(I, I, c));
                    let E = r7.lw(r7.vt(), w, I),
                        j = r7.vt();
                    (r7.B8(j, I),
                        r7.mg(j, j),
                        i.uniformMatrix4fv(b, !1, j),
                        i.uniformMatrix4fv(u, !1, E),
                        i.uniform1i(h, 0),
                        i.drawArrays(i.TRIANGLES, 0, 36),
                        (a = requestAnimationFrame(e)));
                })),
                () => cancelAnimationFrame(a)
            );
        }, [_, x, r, s]));
    let N = p.useCallback(() => {
        let e = s?.getContext("2d");
        null != s &&
            null != e &&
            ((e.fillStyle = "black"),
            e.fillRect(0, 0, s.width, s.height),
            e.drawImage(d.current, 0, 0, s.width, s.height),
            (e.fillStyle = Q.Kr),
            e.fillRect(0, 0, s.width, 2),
            e.fillRect(0, 0, 2, s.height),
            e.fillRect(0, s.height - 2, s.width, 2),
            e.fillRect(s.width - 2, 0, 2, s.height),
            o(a),
            h(!0));
    }, [a, d, s]);
    (p.useEffect(() => {
        null != s &&
            ((d.current.crossOrigin = "anonymous"), (d.current.src = (0, r6.Ez)(a, 512)), (d.current.onload = N));
    }, [a, N, d, s]),
        p.useEffect(
            () => (
                !(function e(t) {
                    let a = 0.001 * t,
                        r = Math.min(a - b.current, 0.1);
                    if (((x.current += -E.current * r), (_.current += -I.current * r), !j.current)) {
                        if (Math.abs(I.current) > v) {
                            let e = I.current > 0 ? 1 : -1;
                            I.current -= 2 * e * window.devicePixelRatio;
                        }
                        if (Math.abs(E.current) > w) {
                            let e = E.current > 0 ? 1 : -1;
                            E.current -= 2 * e * window.devicePixelRatio;
                        }
                    }
                    ((b.current = a), (f.current = requestAnimationFrame(e)));
                })(0),
                () => cancelAnimationFrame(f.current)
            ),
            [v, w],
        ));
    let T = p.useCallback((e) => {
            ((j.current = !0), (I.current = 0), (E.current = 0), (S.current = e.clientX), (C.current = e.clientY));
        }, []),
        R = p.useCallback((e) => {
            if (j.current) {
                let t = (e.clientX - S.current) / window.devicePixelRatio;
                ((I.current = -((e.clientY - C.current) / window.devicePixelRatio) * (100 / window.devicePixelRatio)),
                    (E.current = -t * (100 / window.devicePixelRatio)),
                    (S.current = e.clientX),
                    (C.current = e.clientY));
            }
        }, []),
        O = p.useCallback(() => {
            j.current = !1;
        }, []);
    return (
        p.useEffect(
            () => (
                window.addEventListener("mouseup", O),
                window.addEventListener("mousemove", R),
                () => {
                    (window.removeEventListener("mouseup", O), window.removeEventListener("mousemove", R));
                }
            ),
            [R, O],
        ),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("canvas", {
                    className: m()(r9.Ji, { [r9.q4]: !u }),
                    ref: n,
                    height: 512,
                    width: 512,
                    onMouseDown: T,
                }),
                (0, i.jsx)("canvas", { className: r9.R, ref: c, height: 512, width: 512 }),
            ],
        })
    );
}
var id = a(826820);
let il = [];
function io(e) {
    let { emojiStats: t } = e,
        a = Math.round(t?.numEmojisSent ?? 0),
        r = (0, Z.bD)(t?.numEmojisSentPercentile);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: id.dJ,
                children: [
                    (0, i.jsx)(ry, {
                        icon: ti.EmojiSlightlySmilingFaceIcon,
                        children: tb.intl.string(tf.default.ZTDCIv),
                    }),
                    (0, i.jsx)(rJ, { value: a }),
                ],
            }),
            (0, i.jsx)(rT, {
                children:
                    null != r
                        ? tb.intl.format(tf.default.o7vDrk, {
                              percent: r,
                              percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.NFptic, { numEmojis: a }),
            }),
        ],
    });
}
function iu(e) {
    let { numEmojisSent: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: id.dJ,
                children: [
                    (0, i.jsx)(ry, {
                        icon: ti.EmojiSlightlySmilingFaceIcon,
                        children: tb.intl.string(tf.default.ZTDCIv),
                    }),
                    (0, i.jsx)(r3, { value: t }),
                ],
            }),
            (0, i.jsx)(rT, { children: tb.intl.format(tf.default["660/Rr"], { numEmojis: (0, Z.wj)(t) }) }),
        ],
    });
}
function ih() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.emojis),
        t = (0, g.bG)([u.A], () => (0, Z.y7)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.emojis),
        r = !t && null != a,
        n = (r ? a.emojis : e?.emojis) ?? il,
        [s, c] = p.useState(0),
        d = n[s],
        l = ee(tw);
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: id.kL,
            children: [
                (0, i.jsx)("div", { className: id.KY, children: null != d && (0, i.jsx)(ic, { emoji: d }) }),
                (0, i.jsxs)("div", {
                    className: id.C,
                    children: [
                        r ? (0, i.jsx)(iu, { numEmojisSent: a.numEmojisSent }) : (0, i.jsx)(io, { emojiStats: e }),
                        (0, i.jsx)("div", {
                            className: id.gm,
                            children: n.map((e, t) =>
                                (0, i.jsx)(
                                    ib,
                                    {
                                        emoji: e,
                                        rank: t + 1,
                                        isActive: t === s,
                                        onClick: () => {
                                            (l(), c(t));
                                        },
                                    },
                                    e.id ?? e.name,
                                ),
                            ),
                        }),
                    ],
                }),
            ],
        }),
    });
}
function ib(e) {
    let { emoji: t, rank: a, isActive: r, onClick: n } = e,
        s = !(0, g.bG)([B.Ay], () => B.Ay.useReducedMotion) && !0 === t.animated;
    return (0, i.jsxs)(en.l, {
        size: "custom",
        className: id._X,
        onClick: n,
        "aria-label": tb.intl.formatToPlainString(tf.default["S5+pRg"], { emojiName: t.name, rank: a }),
        "aria-pressed": r,
        children: [
            (0, i.jsx)(rz.A, { className: id.Zg, emojiId: t.id, emojiName: t.name, animated: s }),
            (0, i.jsx)(tl, { variant: "mono-md/bold", className: id.Tm, children: a }),
        ],
    });
}
var ip = a(360450),
    i_ = a(214947),
    im = a(939249),
    ix = a(597770),
    ig = a(559647),
    iA = a(95369),
    iv = a(570287),
    iw = a(486020);
let iI = { 0: 1100, 1: 1e3 };
var iE = a(801305);
let ij = [],
    iS = (0, rG.j5)(Q.Kr),
    iC = { r: 0, g: 0, b: 0, a: 1 },
    iN = {
        "Avatar01/Stroke": iC,
        "Avatar01/Fill": iS,
        "Avatar02/Stroke": iC,
        "Avatar02/Fill": iS,
        "Avatar03/Stroke": iC,
        "Avatar03/Fill": iS,
        "Avatar04/Stroke": iC,
        "Avatar04/Fill": iS,
        "Avatar05/Stroke": iC,
        "Avatar05/Fill": iS,
        ConnectorColor: iS,
    };
function iT(e) {
    return null != e ? iw.Ay.getUserAvatarURL(e, !1, 160, "png") : void 0;
}
function iR(e) {
    let t,
        { route: a, onNextStep: r, onPreviousStep: n } = e,
        s = (0, g.bG)([u.A], () => u.A.stats?.users ?? ij),
        c = (0, g.bG)([u.A], () => u.A.stats?.sidekick),
        d = (0, g.bG)([U.default], () => U.default.getCurrentUser()),
        l = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        o = p.useRef(null),
        h = p.useRef(void 0),
        { animationState: f, isTransitioning: b } = (function (e, t) {
            var a;
            let [r, i] = p.useState({ route: e, hasShownSquad: e === C.gr.SQUAD, transition: null });
            r.route !== e &&
                i({
                    route: e,
                    hasShownSquad: r.hasShownSquad || e === C.gr.SQUAD,
                    transition:
                        ((a = r.route),
                        t
                            ? null
                            : a === C.gr.SQUAD && e === C.gr.SIDEKICK
                              ? 0
                              : a === C.gr.SIDEKICK && e === C.gr.SQUAD
                                ? 1
                                : null),
                });
            let { transition: n } = r;
            p.useEffect(() => {
                if (null == n) return;
                let e = setTimeout(() => i((e) => ({ ...e, transition: null })), iI[n]);
                return () => clearTimeout(e);
            }, [n]);
            let s = e === C.gr.SIDEKICK || e === C.gr.SIDEKICK_LEAVE;
            return {
                animationState: (function (e) {
                    let { route: t, hasShownSquad: a, transition: r, isReducedMotion: i } = e;
                    switch (t) {
                        case C.gr.SQUAD_TRANSITION:
                            return 5 * !!a;
                        case C.gr.SQUAD:
                            return 1;
                        case C.gr.SIDEKICK:
                            return 0 === r ? 2 : 3;
                        case C.gr.SIDEKICK_LEAVE:
                            return i ? 3 : 4;
                        default:
                            return 0;
                    }
                })({ route: e, hasShownSquad: r.hasShownSquad, transition: n, isReducedMotion: t }),
                isTransitioning: null != n,
                showsSidekickPair: s ? 0 !== n : 1 === n,
            };
        })(a, l);
    ((t = p.useRef(!0)),
        p.useEffect(() => {
            if (a !== C.gr.SIDEKICK_LEAVE) {
                t.current = !1;
                return;
            }
            if (t.current) return void n();
            if (l) return void r();
            let e = setTimeout(r, 1e3);
            return () => clearTimeout(e);
        }, [r, n, l, a]));
    let [_, x] = s,
        A = (0, rF.tx)(_) ?? "",
        w = (0, rF.tx)(x) ?? "",
        I = A.toLocaleUpperCase(),
        E = w.toLocaleUpperCase(),
        j = (0, rF.tx)(c?.user) ?? "",
        S = [
            { user: c?.user, name: j },
            { user: _, name: A },
            { user: x, name: w },
        ].filter((e) => null != e.user),
        N = s.length < 2,
        T = a === C.gr.SIDEKICK || a === C.gr.SIDEKICK_LEAVE;
    p.useEffect(() => () => clearInterval(h.current), []);
    let R = p.useCallback(() => {
        (clearInterval(h.current),
            (h.current = setInterval(() => {
                let e = o.current?.getProperties();
                e?.twoFriends?.value === N &&
                    e?.reducedMotion?.value === l &&
                    e?.["Avatar01/Username"]?.value === j.toLocaleUpperCase() &&
                    (o.current?.play(), clearInterval(h.current));
            }, 50)));
    }, [l, j, N]);
    return (0, i.jsxs)(ri, {
        children: [
            (0, i.jsx)(ip.m, {
                ref: o,
                className: iE.lW,
                fit: "contain",
                autoplay: !1,
                onLoad: R,
                withReducedMotion: "play",
                dataBinding: {
                    ...iN,
                    AnimationState: f,
                    "Avatar01/img": iT(c?.user),
                    "Avatar02/img": iT(x),
                    "Avatar03/img": iT(_),
                    "Avatar04/img": iT(c?.user),
                    "Avatar05/img": iT(d),
                    "Avatar01/Username": j.toLocaleUpperCase(),
                    "Avatar02/Username": E,
                    "Avatar03/Username": I,
                    "Avatar04/Username": j.toLocaleUpperCase(),
                    twoFriends: N,
                    reducedMotion: l,
                },
            }),
            (0, i.jsx)(ed, {
                visible: a === C.gr.SQUAD_TRANSITION,
                enter: V.aw,
                exit: V.VI,
                mountAfterDelay: !0,
                className: m()(iE.Qs, iE.kY),
                children: (0, i.jsx)(iO, {}),
            }),
            (0, i.jsxs)(ed, {
                visible: a === C.gr.SQUAD && !b,
                enter: V.aw,
                exit: V.VI,
                mountAfterDelay: !0,
                className: iE.Qs,
                children: [
                    (0, i.jsx)(iM, {
                        title: tb.intl.string(aj.default.OzY5Ns),
                        accessibilityLabel: tb.intl.string(tf.default.OSo1fB),
                        description: tb.intl.string(tf.default.EqdLDd),
                    }),
                    (0, i.jsx)(v.A, {
                        tag: "ul",
                        children: S.map((e, t) => (0, i.jsx)("li", { children: e.name }, t)),
                    }),
                ],
            }),
            null != c &&
                (0, i.jsxs)(ed, {
                    visible: T && !b,
                    enter: V.Mj,
                    exit: V.VI,
                    mountAfterDelay: !0,
                    className: m()(iE.Qs, iE.yG),
                    children: [
                        (0, i.jsxs)("div", {
                            className: iE.Cv,
                            children: [
                                (0, i.jsx)(iM, {
                                    title: tb.intl.string(aj.default["+uwOHt"]),
                                    accessibilityLabel: tb.intl.string(tf.default.X4EiRH),
                                    description: tb.intl.string(tf.default["/ctmGw"]),
                                }),
                                (0, i.jsx)(v.A, { children: j }),
                                (0, i.jsx)(iy, { sidekick: c }),
                            ],
                        }),
                        (0, i.jsx)(iL, { user: c.user, username: j }),
                    ],
                }),
        ],
    });
}
function iO() {
    let e = tn();
    return (0, i.jsx)("div", {
        ref: e,
        className: m()(iE.Qs, iE.kY),
        children: (0, i.jsx)(rT, { children: tb.intl.string(tf.default["6RSp5q"]) }),
    });
}
function iM(e) {
    let { title: t, accessibilityLabel: a, description: r } = e,
        n = tn();
    return (0, i.jsxs)("div", {
        className: iE.wx,
        children: [
            (0, i.jsxs)(rR, {
                ref: n,
                className: iE.R_,
                accessibilityLabel: a,
                children: [
                    (0, i.jsx)(rM, { icon: i_.FriendsIcon, children: tb.intl.string(aj.default.ZQakPR) }),
                    (0, i.jsx)(tl, { variant: "display-lg", className: iE.Vy, children: t }),
                ],
            }),
            (0, i.jsx)(rT, { children: r }),
        ],
    });
}
function iy(e) {
    let { sidekick: t } = e,
        a = Math.round(t.numMessagesSent),
        r = Math.round(t.numVoiceMinutes);
    return (0, i.jsxs)("div", {
        className: iE.M1,
        children: [
            (0, i.jsxs)("div", {
                className: iE.dJ,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aE.ChatIcon, { size: "md", color: "currentColor" }),
                    (0, i.jsx)(tl, {
                        variant: "heading-xxl/medium",
                        className: iE.wk,
                        children: a.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: iE.dJ,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aT.MicrophoneIcon, { size: "md", color: "currentColor" }),
                    (0, i.jsx)(tl, {
                        variant: "heading-xxl/medium",
                        className: iE.wk,
                        children: r.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, i.jsx)(v.A, {
                children: tb.intl.formatToPlainString(tf.default.NafXAs, { numMessages: a, numMinutes: r }),
            }),
        ],
    });
}
function iL(e) {
    let { user: t, username: a } = e,
        [r, s] = p.useState(""),
        [c, d] = p.useState(!1),
        [l, u] = p.useState(!1),
        h = (0, iv.A)(t.id),
        b = r.trim(),
        _ = b.length > 0 && b.length <= 250 && !c && !l,
        x = c ? tb.intl.string(tb.t.fjcCk5) : tb.intl.formatToPlainString(tb.t["0ZQw/X"], { name: a });
    return h
        ? (0, i.jsxs)("div", {
              className: iE.OG,
              children: [
                  (0, i.jsx)("textarea", {
                      className: iE.yB,
                      value: r,
                      onChange: (e) => s(e.target.value),
                      maxLength: 250,
                      disabled: c || l,
                      placeholder: x,
                      "aria-label": x,
                  }),
                  (0, i.jsxs)("div", {
                      className: iE.n,
                      children: [
                          (0, i.jsx)(im.D, {
                              className: iE.KD,
                              onClick: function () {
                                  ((0, f.TH)(t.id),
                                      (0, iA.A)({
                                          giftRecipient: t,
                                          analyticsLocations: [tH.A.CHECKPOINT, tH.A.CHECKPOINT_SIDEKICK],
                                      }));
                              },
                              "aria-label": tb.intl.string(tb.t.Ve9Ge6),
                              children: (0, i.jsx)(ix.GiftIcon, { size: "refresh_sm", color: "currentColor" }),
                          }),
                          (0, i.jsx)(im.D, {
                              className: m()(iE.KD, { [iE.r9]: !_ }),
                              onClick: async function () {
                                  if (_) {
                                      u(!0);
                                      try {
                                          (await (0, o.fr)(b, t.id),
                                              s(""),
                                              d(!0),
                                              A.O.announce(tb.intl.string(tb.t.fjcCk5), "polite"));
                                      } catch {
                                          (0, n.P0)({ text: tb.intl.string(tb.t.fEptJP), variant: "critical" });
                                      } finally {
                                          u(!1);
                                      }
                                  }
                              },
                              "aria-disabled": !_,
                              "aria-label": tb.intl.string(tb.t.oeb1vg),
                              children: (0, i.jsx)(ig.SendMessageIcon, { size: "refresh_sm", color: "currentColor" }),
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var ik = a(9767);
function iD(e) {
    let { games: t } = e,
        a = Math.round(t?.totalDaysPlayed ?? 0),
        r = (0, Z.bD)(t?.totalDaysPlayedPercentile);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: ik.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aA.CalendarIcon, children: tb.intl.string(tf.default["4N5p4D"]) }),
                    (0, i.jsx)(rJ, { value: a }),
                ],
            }),
            (0, i.jsx)(rT, {
                children:
                    null != r
                        ? tb.intl.format(tf.default["4FXB/m"], {
                              percent: r,
                              percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.iCKjh6, { numDays: a }),
            }),
        ],
    });
}
function iP(e) {
    let { numUsersPlayedEveryDay: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: ik.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aA.CalendarIcon, children: tb.intl.string(tf.default["dx4+NI"]) }),
                    (0, i.jsx)(r3, { value: t }),
                ],
            }),
            (0, i.jsx)(rT, { children: tb.intl.string(tf.default["7nfXWu"]) }),
        ],
    });
}
function iU() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games),
        t = (0, g.bG)([u.A], () => (0, Z.uO)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.games?.numUsersPlayedEveryDay),
        r = !t && null != a;
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: ik.kL,
            children: [
                (0, i.jsx)(e5, {
                    animatedSrc:
                        "https://cdn.discordapp.com/assets/content/e3289e9a0a7faf4db23c3fefa390126fc64a09120fdb701f9dea833dddf671ef.png",
                    staticSrc:
                        "https://cdn.discordapp.com/assets/content/312abde9b19fcf85150d507de3f33096992506459b895ab3ea8d92c8f1e04a28.png",
                    className: ik.HW,
                }),
                (0, i.jsx)("div", {
                    className: ik.C,
                    children: r ? (0, i.jsx)(iP, { numUsersPlayedEveryDay: a }) : (0, i.jsx)(iD, { games: e }),
                }),
            ],
        }),
    });
}
var iG = a(95362),
    iH = a(828062);
function iF(e) {
    let { children: t } = e;
    return (0, i.jsx)(tl, { variant: "display-lg", className: iH.V, children: t });
}
function iK(e) {
    let { children: t } = e;
    return (0, i.jsx)(to, { variant: "display-lg", className: iH.V, children: t });
}
var iB = a(109112),
    iV = a(311043),
    iz = a(883053);
function iW(e) {
    let { rank: t, className: a } = e;
    return (0, i.jsxs)(th, { className: m()(iz.T, a), children: ["#", t] });
}
var iq = a(770178),
    iY = a(102189);
let iX = { fireOnMount: !0, fireOnDepsChange: !0 };
function iZ(e) {
    let { text: t, textRef: a, children: r } = e,
        n = (function (e, t) {
            let [a, r] = p.useState(!1),
                i = p.useCallback((e) => {
                    let { target: t } = e;
                    r(t.scrollWidth > t.clientWidth);
                }, []);
            return ((0, iq.g)(e, i, [t], iX), a);
        })(a, t);
    return (0, i.jsx)(aK.m, {
        text: t,
        position: "bottom",
        anchorRef: a,
        shouldShow: n,
        ariaHidden: !0,
        children: r({ tabIndex: n ? 0 : void 0, className: iY.Y }),
    });
}
var iQ = a(331144);
let iJ = {
        viewBox: `0 0 ${ac.width} ${ac.height}`,
        outline:
            "M-2 -2L183.811 -2L194 9.029L194 253L8.24 253L-2 242.84ZM0 242.007L9.064 251L192 251L192 9.811L182.936 0L0 0ZM-2 -2L182 -2L182 242L-2 242ZM0 240L180 240L180 0L0 0Z",
        corner: "M179.582 239.13L192.002 251.508",
    },
    i$ = {
        viewBox: `0 0 ${ad.width} ${ad.height}`,
        outline:
            "M-2 -2L221.452 -2L233.503 11.103L233.503 306.01L10.103 306.01L-2 293.947ZM0 293.117L10.929 304.01L231.503 304.01L231.503 11.883L220.574 0L0 0ZM-2 -2L222 -2L222 295L-2 295ZM0 293L220 293L220 0L0 0Z",
        corner: "M219.582 291.133L232.002 303.511",
        stripes:
            "M10.93 291.133l13.91 13.863M20.863 291.133l13.91 13.863M30.801 291.133l13.91 13.863M40.738 291.133l13.91 13.863M50.672 291.133l13.91 13.863M60.609 291.133l13.91 13.863M70.543 291.133l13.91 13.863M80.481 291.133l13.91 13.863M90.414 291.133l13.91 13.863M100.352 291.133l13.91 13.863M110.285 291.133l13.91 13.863M120.223 291.133l13.91 13.863M130.16 291.133l13.91 13.863M140.094 291.133l13.91 13.863M150.031 291.133l13.91 13.863M159.965 291.133l13.91 13.863M169.902 291.133l13.91 13.863M179.836 291.133l13.91 13.863M189.773 291.133l13.91 13.863M199.707 291.133l13.91 13.863M209.645 291.133l13.91 13.863M219.582 13.867l12.42 12.378M219.582 23.766l12.42 12.378M219.582 33.672l12.42 12.378M219.582 43.57l12.42 12.378M219.582 53.477l12.42 12.378M219.582 63.375l12.42 12.378M219.582 73.281l12.42 12.378M219.582 83.18l12.42 12.378M219.582 93.086l12.42 12.378M219.582 102.984l12.42 12.378M219.582 112.891l12.42 12.378M219.582 122.789l12.42 12.378M219.582 132.695l12.42 12.378M219.582 142.594l12.42 12.378M219.582 152.5l12.42 12.378M219.582 162.406l12.42 12.378M219.582 172.305l12.42 12.378M219.582 182.211l12.42 12.378M219.582 192.109l12.42 12.378M219.582 202.016l12.42 12.378M219.582 211.914l12.42 12.378M219.582 221.82l12.42 12.378M219.582 231.719l12.42 12.378M219.582 241.625l12.42 12.378M219.582 251.523l12.42 12.378M219.582 261.43l12.42 12.378M219.582 271.328l12.42 12.378M219.582 281.234l12.42 12.378",
    };
function i0(e) {
    let { paths: t, className: a, children: r } = e;
    return (0, i.jsxs)("div", {
        className: m()(iQ.aP, a),
        children: [
            (0, i.jsxs)("svg", {
                className: iQ.qd,
                viewBox: t.viewBox,
                preserveAspectRatio: "none",
                "aria-hidden": !0,
                children: [
                    null != t.stripes && (0, i.jsx)("path", { d: t.stripes, className: iQ.RY }),
                    (0, i.jsx)("path", { d: t.corner, className: iQ.WO }),
                ],
            }),
            r,
            (0, i.jsx)("svg", {
                className: iQ.qd,
                viewBox: t.viewBox,
                preserveAspectRatio: "none",
                "aria-hidden": !0,
                children: (0, i.jsx)("path", { d: t.outline, className: iQ.rj }),
            }),
        ],
    });
}
function i1(e) {
    return (0, i.jsx)(i0, { ...e, paths: iJ });
}
function i2(e) {
    return (0, i.jsx)(i0, { ...e, paths: i$ });
}
var i3 = a(497357);
function i8(e) {
    let {
            game: { id: t, name: a, coverImageHash: r },
            rank: n,
            label: s,
            frame: c,
            style: d,
            accessibilityLabel: l,
            className: o,
            textRef: u,
            lineClamp: h,
            ...f
        } = e,
        b = (0, g.bG)(
            [iV.A],
            () =>
                iV.A.getGame(t)?.getCoverURL(300) ??
                iw.Ay.getApplicationIconURL({ id: t, icon: r, size: 300, keepAspectRatio: !0, fallbackAvatar: !1 }),
        );
    return (0, i.jsxs)("div", {
        ...f,
        role: "listitem",
        className: m()(i3.LO, o),
        style: d,
        children: [
            (0, i.jsx)("div", {
                className: i3.Tn,
                "aria-hidden": null != l,
                children: (0, i.jsxs)(c, {
                    className: i3.LG,
                    children: [
                        null != b
                            ? (0, i.jsx)("img", { src: b, alt: "", className: i3.Qw })
                            : (0, i.jsx)("div", {
                                  className: m()(i3.Qw, i3.uj),
                                  children: (0, i.jsx)(iB.UnknownGameIcon, { size: "lg" }),
                              }),
                        null != n && (0, i.jsx)(iW, { rank: n, className: i3.Tm }),
                    ],
                }),
            }),
            (0, i.jsxs)("div", {
                className: i3.zH,
                "aria-hidden": null != l,
                children: [
                    (0, i.jsx)(tl, {
                        ref: u,
                        variant: "heading-xl/medium",
                        className: i3.UU,
                        lineClamp: h,
                        children: a,
                    }),
                    (0, i.jsx)(tl, { variant: "mono-md/bold", className: i3.Pf, children: s }),
                ],
            }),
            null != l && (0, i.jsx)(v.A, { children: l }),
        ],
    });
}
function i7(e) {
    let t = p.useRef(null);
    return (0, i.jsx)(iZ, {
        text: e.game.name,
        textRef: t,
        children: (a) => {
            let { tabIndex: r, className: n } = a;
            return (0, i.jsx)(i8, { ...e, className: m()(e.className, n), tabIndex: r, textRef: t, lineClamp: 1 });
        },
    });
}
function i6(e, t, a) {
    return tb.intl.formatToPlainString(tf.default.mqdLhl, { gameName: e.name, rank: t, numSessions: a });
}
function i9(e) {
    let { numSessions: t, ...a } = e,
        r = Math.round(t);
    return (0, i.jsx)(i7, { ...a, label: r, frame: i1, style: ao, accessibilityLabel: i6(a.game, a.rank, r) });
}
function i5(e) {
    let { numSessions: t, ...a } = e,
        r = Math.round(t);
    return (0, i.jsx)(i7, { ...a, rank: 1, label: r, frame: i2, style: au, accessibilityLabel: i6(a.game, 1, r) });
}
function i4(e) {
    return (0, i.jsx)(i8, { ...e, frame: i1, style: ao, className: i3.Ku });
}
var ne = a(842807);
let nt = [];
function na(e) {
    let { gameStats: t } = e,
        a = Math.round(t?.totalGamesPlayed ?? 0),
        r = (0, Z.bD)(t?.totalGamesPlayedPercentile),
        n = t?.games ?? nt;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: ne.wx,
                children: [
                    (0, i.jsxs)("div", {
                        className: ne.dJ,
                        children: [
                            (0, i.jsx)(ry, {
                                icon: aw.GameControllerIcon,
                                children: tb.intl.string(tf.default.HM2fjf),
                            }),
                            (0, i.jsx)(rJ, { value: a }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: m()(ne.h_, null != r ? ne.xo : ne.gv),
                        children: (0, i.jsx)(rT, {
                            children:
                                null != r
                                    ? tb.intl.format(tf.default["hc0/yJ"], {
                                          percent: r,
                                          percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                                      })
                                    : tb.intl.format(tf.default.aJMJ6b, { numGames: a }),
                        }),
                    }),
                ],
            }),
            (0, i.jsx)(iG.Ip, {
                orientation: "horizontal",
                scrollbarGutter: !1,
                fade: !0,
                className: ne.ag,
                role: "list",
                children: n.map((e, t) => {
                    let { game: a, numSessions: r } = e;
                    return 0 === t
                        ? (0, i.jsx)(i5, { game: a, numSessions: r }, a.id)
                        : (0, i.jsx)(i9, { game: a, rank: t + 1, numSessions: r }, a.id);
                }),
            }),
        ],
    });
}
function nr(e) {
    let { gameStats: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: m()(ne.wx, ne.l7),
                children: [
                    (0, i.jsxs)("div", {
                        className: ne.dJ,
                        children: [
                            (0, i.jsx)(rt, { className: ne.gi }),
                            (0, i.jsx)(iK, { children: tb.intl.string(tf.default.qbCgI7) }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: ne.h_,
                        children: (0, i.jsx)(rT, { children: tb.intl.string(tf.default["0oDeiM"]) }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: m()(ne.ag, ne.Zs),
                role: "list",
                children: Q.Jb.map((e) => {
                    let { list: a, label: r } = e,
                        n = t[a][0];
                    return null != n ? (0, i.jsx)(i4, { game: n, label: tb.intl.string(r) }, a) : null;
                }),
            }),
        ],
    });
}
function ni() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games),
        t = (0, g.bG)([u.A], () => (0, Z.IH)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.games),
        r = !t && null != a;
    return (0, i.jsx)(ri, {
        children: (0, i.jsx)("div", {
            className: m()(ne.kL, { [ne.TF]: r }),
            children: r ? (0, i.jsx)(nr, { gameStats: a }) : (0, i.jsx)(na, { gameStats: e }),
        }),
    });
}
var nn = a(167662);
function ns(e) {
    let { messages: t } = e,
        a = Math.round(t?.numMessagesSent ?? 0),
        r = (0, Z.bD)(t?.numMessagesSentPercentile);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: nn.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aE.ChatIcon, children: tb.intl.string(aj.default.wWKySP) }),
                    (0, i.jsx)(rJ, { value: a }),
                ],
            }),
            (0, i.jsx)(rT, {
                children:
                    null != r
                        ? tb.intl.format(tf.default.TOMBAW, {
                              percent: r,
                              percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.cYCqz8, { numMessages: a }),
            }),
        ],
    });
}
function nc(e) {
    let { numWordsSent: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: nn.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aE.ChatIcon, children: tb.intl.string(tf.default["2BuyVC"]) }),
                    (0, i.jsx)(r3, { value: t }),
                ],
            }),
            (0, i.jsx)(rT, {
                children: tb.intl.format(tf.default.bAxEs2, {
                    numWords: (0, Z.wj)(t),
                    numCopies: (0, Z.wj)((0, Z.yQ)(t)),
                }),
            }),
        ],
    });
}
function nd() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.messages),
        t = (0, g.bG)([u.A], () => (0, Z.nb)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.messages?.numWordsSent),
        r = !t && null != a;
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: nn.kL,
            children: [
                (0, i.jsx)(e5, {
                    animatedSrc:
                        "https://cdn.discordapp.com/assets/content/d2d8036bb6a32967893421f9956b9e8ed30abde474f68c1a34e824205549c5a1.png",
                    staticSrc:
                        "https://cdn.discordapp.com/assets/content/1dfd8684180df4216b23f0a61617250be8fcc12bc1970ac259892f34fbdb836d.png",
                    className: nn.HW,
                }),
                (0, i.jsx)("div", {
                    className: nn.C,
                    children: r ? (0, i.jsx)(nc, { numWordsSent: a }) : (0, i.jsx)(ns, { messages: e }),
                }),
            ],
        }),
    });
}
var nl = a(682163),
    no = a(224865);
let nu = nl.iu[nl.Ay.Sizes.XLARGE];
function nh(e) {
    let { guild: t, size: a } = e;
    return null == t.icon && a < 48
        ? (0, i.jsx)("div", {
              className: m()(no.K, no.J),
              style: { width: a, height: a },
              "aria-hidden": !0,
              children: (0, i.jsx)(ts.E, { variant: "body-md/medium", children: (0, Z.oW)(t.name) }),
          })
        : (0, i.jsx)(nl.Ay, {
              guild: t,
              size: nl.Ay.Sizes.XLARGE,
              iconSize: a,
              textScale: a / nu,
              className: no.K,
              style: { width: a, height: a, borderRadius: 0 },
              "aria-hidden": !0,
          });
}
var nf = a(140645);
function nb(e) {
    let { numVoiceMinutes: t, numMessagesSent: a } = e,
        r = Math.round(t),
        n = Math.round(a);
    return (0, i.jsxs)("div", {
        className: nf.M1,
        children: [
            (0, i.jsxs)("div", {
                className: nf.dJ,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aT.MicrophoneIcon, { size: "md", color: "currentColor" }),
                    (0, i.jsx)(tl, {
                        variant: "mono-md/bold",
                        className: nf.Qq,
                        children: r.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: nf.dJ,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aE.ChatIcon, { size: "md", color: "currentColor" }),
                    (0, i.jsx)(tl, {
                        variant: "mono-md/bold",
                        className: nf.Qq,
                        children: n.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, i.jsx)(v.A, {
                children: tb.intl.formatToPlainString(tf.default["OQjeY/"], { numMinutes: r, numMessages: n }),
            }),
        ],
    });
}
var np = a(972106);
let n_ = [];
function nm(e) {
    let { guild: t, rank: a, iconSize: r = 100, children: n } = e,
        s = p.useRef(null);
    return (0, i.jsx)(iZ, {
        text: t.name,
        textRef: s,
        children: (e) => {
            let { tabIndex: c, className: d } = e;
            return (0, i.jsxs)("li", {
                className: m()(np.w_, d),
                tabIndex: c,
                children: [
                    (0, i.jsxs)("div", {
                        className: np.jj,
                        children: [
                            (0, i.jsx)(iW, { rank: a }),
                            (0, i.jsxs)("div", {
                                className: np.gI,
                                children: [
                                    (0, i.jsx)(tl, {
                                        ref: s,
                                        variant: "heading-xxl/medium",
                                        className: np.J5,
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                    n,
                                ],
                            }),
                        ],
                    }),
                    (0, i.jsx)(nh, { guild: t, size: r }),
                ],
            });
        },
    });
}
function nx(e) {
    let { guild: t, numVoiceMinutes: a, numMessagesSent: r } = e;
    return (0, i.jsx)(nm, {
        guild: t,
        rank: 1,
        iconSize: 140,
        children: (0, i.jsx)(nb, { numVoiceMinutes: a, numMessagesSent: r }),
    });
}
function ng(e) {
    let { guilds: t } = e,
        a = tn();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: np.wx,
                children: [
                    (0, i.jsxs)(rR, {
                        ref: a,
                        className: np.R_,
                        accessibilityLabel: tb.intl.string(tf.default.FroqRf),
                        children: [
                            (0, i.jsx)(rM, { icon: aC.ServerIcon, children: tb.intl.string(tf.default.Mb5E6r) }),
                            (0, i.jsx)(iF, { children: tb.intl.string(aj.default.F0fkrh) }),
                        ],
                    }),
                    (0, i.jsx)(rT, { children: tb.intl.string(tf.default.IN1DaS) }),
                ],
            }),
            (0, i.jsx)("ul", {
                className: np.Pl,
                children: t.map((e, t) => {
                    let { guild: a, numMessagesSent: r, numVoiceMinutes: n } = e;
                    return 0 === t
                        ? (0, i.jsx)(nx, { guild: a, numMessagesSent: r ?? 0, numVoiceMinutes: n ?? 0 }, a.id)
                        : (0, i.jsx)(nm, { guild: a, rank: t + 1 }, a.id);
                }),
            }),
        ],
    });
}
function nA(e) {
    let { guilds: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: np.wx,
                children: [
                    (0, i.jsxs)("div", {
                        className: np.R_,
                        children: [
                            (0, i.jsx)(rt, { className: np.gi }),
                            (0, i.jsx)(iK, { children: tb.intl.string(aj.default.F0fkrh) }),
                        ],
                    }),
                    (0, i.jsx)(rT, { children: tb.intl.string(tf.default.bhnqop) }),
                ],
            }),
            (0, i.jsx)("ul", {
                className: np.Pl,
                children: t.map((e, t) => (0, i.jsx)(nm, { guild: e, rank: t + 1 }, e.id)),
            }),
        ],
    });
}
function nv() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds ?? n_),
        t = (0, g.bG)([u.A], () => u.A.globalStats?.guilds?.guildsByMembers),
        a = 0 === e.length && null != t;
    return (0, i.jsx)(ri, {
        children: (0, i.jsx)("div", {
            className: np.kL,
            children: a ? (0, i.jsx)(nA, { guilds: t }) : (0, i.jsx)(ng, { guilds: e }),
        }),
    });
}
var nw = a(155094);
function nI(e) {
    let { icon: t, title: a, description: r } = e;
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: nw.Q,
            children: [(0, i.jsx)(ry, { icon: t, children: a }), (0, i.jsx)(rT, { children: r })],
        }),
    });
}
var nE = a(7584),
    nj = a(772210),
    nS = a(33293),
    nC = a(498137),
    nN = a(192339),
    nT = a(834109),
    nR = a(48763);
function nO(e) {
    let { character: t } = e,
        a = (0, nj.A)(t, 448),
        r = (0, E.o)(t);
    return (0, i.jsxs)(nC.A, {
        cardColorPalette: r,
        size: nR.W.LG,
        isLoading: "loading" === a.status,
        children: [
            (0, i.jsx)(nN.A, {}),
            (0, i.jsx)(nT.A, { variant: "full" }),
            (0, i.jsx)(nS.A, { character: t, images: a }),
        ],
    });
}
var nM = a(58410);
function ny() {
    let e = (0, g.bG)([u.A], () => u.A.stats),
        t = (0, g.bG)([u.A], () => u.A.character);
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: nM.z,
            children: [
                null != t ? (0, i.jsx)(nO, { character: t }) : null,
                (0, i.jsx)("div", {
                    className: m()(nM.zH, null === e && nM.gz),
                    children:
                        null === e
                            ? (0, i.jsxs)(i.Fragment, {
                                  children: [(0, i.jsx)(nL, {}), (0, i.jsx)(nk, { character: t })],
                              })
                            : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(nL, {}), (0, i.jsx)(nD, { stats: e })] }),
                }),
            ],
        }),
    });
}
function nL() {
    let e = tn();
    return (0, i.jsxs)(rR, {
        ref: e,
        className: nM.R_,
        accessibilityLabel: tb.intl.string(tf.default.ASrTAc),
        children: [
            (0, i.jsx)(rM, { icon: ro.ExperimentalCheckpointIcon, children: tb.intl.string(aj.default.ir6nEQ) }),
            (0, i.jsx)(tl, { variant: "display-lg", className: nM.Vy, children: tb.intl.string(aj.default.y4M1na) }),
        ],
    });
}
function nk(e) {
    let { character: t } = e,
        a = (0, rf.Go)(rd.Q.CHARACTER_ONLY, t, null),
        r = (0, rh.B3)("checkpoint_summary_screen");
    return (0, i.jsxs)("div", {
        className: nM.RU,
        children: [
            (0, i.jsx)(rT, { children: tb.intl.string(tf.default["GL+yOs"]) }),
            null != t
                ? (0, i.jsxs)("div", {
                      className: nM.o1,
                      children: [
                          (0, i.jsx)(rA, { cardType: rd.Q.CHARACTER_ONLY, checkpointData: a }),
                          r ? (0, i.jsx)(rC, { cardType: rd.Q.CHARACTER_ONLY, checkpointData: a }) : null,
                      ],
                  })
                : null,
        ],
    });
}
function nD(e) {
    let { stats: t } = e,
        a = t.guilds?.guilds[0],
        r = t.emojis?.emojis[0],
        n = t.games?.games[0]?.game,
        s =
            null != n
                ? iw.Ay.getApplicationIconURL({ id: n.id, icon: n.iconHash, size: 40, fallbackAvatar: !1 })
                : void 0;
    return (0, i.jsxs)("div", {
        className: nM.M1,
        children: [
            (0, i.jsx)(nP, { label: tb.intl.string(tf.default.MSrV9z), value: t.voice?.totalVoiceMinutes }),
            (0, i.jsx)(nP, { label: tb.intl.string(tf.default.hhh11L), value: t.messages?.numMessagesSent }),
            (0, i.jsx)(nP, { label: tb.intl.string(tf.default["f5S+pt"]), value: a?.numDaysInteracted }),
            (0, i.jsx)(nU, {
                label: tb.intl.string(aj.default["8XPMJj"]),
                icon: null != a ? (0, i.jsx)(nh, { guild: a.guild, size: 40 }) : (0, i.jsx)(nG, {}),
                name: null != a ? a.guild.name : tb.intl.string(tb.t.PoWNfe),
            }),
            (0, i.jsx)(nP, { label: tb.intl.string(tf.default.xVSlv3), value: t.emojis?.numEmojisSent }),
            (0, i.jsx)(nU, {
                label: tb.intl.string(aj.default["3sARW7"]),
                icon:
                    null != r
                        ? (0, i.jsx)(rz.A, {
                              emojiId: r.id,
                              emojiName: null == r.id ? r.name : void 0,
                              animated: r.animated,
                              alt: "",
                              className: nM.Kk,
                          })
                        : (0, i.jsx)(nG, {}),
                name:
                    null == r
                        ? tb.intl.string(tb.t.PoWNfe)
                        : null == r.id
                          ? nE.Ay.convertSurrogateToName(r.name)
                          : `:${r.name}:`,
            }),
            (0, i.jsx)(nP, { label: tb.intl.string(tf.default.y2Y1DD), value: t.games?.totalDaysPlayed }),
            (0, i.jsx)(nU, {
                label: tb.intl.string(aj.default.RbT4Zq),
                icon:
                    null != s
                        ? (0, i.jsx)("img", { src: s, alt: "", className: m()(nM.Kk, nM.Gt) })
                        : null == n
                          ? (0, i.jsx)(nG, {})
                          : (0, i.jsx)("div", {
                                className: m()(nM.Kk, nM.Gc),
                                children: (0, i.jsx)(iB.UnknownGameIcon, { size: "md", color: "currentColor" }),
                            }),
                name: null != n ? n.name : tb.intl.string(tb.t.PoWNfe),
            }),
        ],
    });
}
function nP(e) {
    let { label: t, value: a } = e;
    return (0, i.jsxs)("div", {
        className: nM.dJ,
        children: [
            (0, i.jsx)(tl, { variant: "heading-md/semibold", children: t }),
            (0, i.jsx)(tl, {
                variant: "heading-xxl/medium",
                className: nM.wk,
                children: Math.round(a ?? 0).toLocaleString(tb.intl.currentLocale),
            }),
        ],
    });
}
function nU(e) {
    let { label: t, icon: a, name: r } = e,
        n = p.useRef(null);
    return (0, i.jsx)(iZ, {
        text: r,
        textRef: n,
        children: (e) => {
            let { tabIndex: s, className: c } = e;
            return (0, i.jsxs)("div", {
                className: m()(nM.dJ, nM.u4, c),
                tabIndex: s,
                children: [
                    (0, i.jsx)(tl, { variant: "heading-md/semibold", children: t }),
                    (0, i.jsxs)("div", {
                        className: nM.AS,
                        children: [
                            a,
                            (0, i.jsx)(tl, {
                                ref: n,
                                variant: "heading-xl/medium",
                                lineClamp: 1,
                                className: nM.TJ,
                                children: r,
                            }),
                        ],
                    }),
                ],
            });
        },
    });
}
function nG() {
    return (0, i.jsx)("div", {
        className: m()(nM.Kk, nM.Gc, nM.Wn),
        children: (0, i.jsx)(iB.UnknownGameIcon, { size: "lg", color: "currentColor" }),
    });
}
var nH = a(651946);
function nF() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds[0]),
        t = Math.round(e?.numDaysInteracted ?? 0),
        a = (0, Z.bD)(e?.numDaysInteractedPercentile),
        r = p.useRef(null);
    return (0, i.jsx)(ri, {
        children: (0, i.jsxs)("div", {
            className: nH.kL,
            children: [
                (0, i.jsxs)("div", {
                    className: nH.wx,
                    children: [
                        (0, i.jsxs)("div", {
                            className: nH.R_,
                            children: [
                                (0, i.jsx)(ry, { icon: aC.ServerIcon, children: tb.intl.string(tf.default["M+a+t1"]) }),
                                (0, i.jsx)(rJ, { value: t }),
                            ],
                        }),
                        (0, i.jsx)(rT, {
                            children:
                                null != a
                                    ? tb.intl.format(tf.default.sIDTV1, {
                                          numDays: t,
                                          percent: a,
                                          percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                                      })
                                    : tb.intl.format(tf.default.nLCUQ4, { numDays: t }),
                        }),
                    ],
                }),
                null != e &&
                    (0, i.jsx)("div", {
                        className: nH.bU,
                        children: (0, i.jsx)(iZ, {
                            text: e.guild.name,
                            textRef: r,
                            children: (t) => {
                                let { tabIndex: a, className: n } = t;
                                return (0, i.jsxs)("div", {
                                    className: m()(nH.Nr, n),
                                    style: { width: 360 },
                                    tabIndex: a,
                                    children: [
                                        (0, i.jsx)(nh, { guild: e.guild, size: 360 }),
                                        (0, i.jsxs)("div", {
                                            className: nH.zH,
                                            children: [
                                                (0, i.jsx)(tl, {
                                                    ref: r,
                                                    variant: "heading-xxl/medium",
                                                    className: nH.J5,
                                                    lineClamp: 1,
                                                    children: e.guild.name,
                                                }),
                                                (0, i.jsx)(nb, {
                                                    numVoiceMinutes: e.numVoiceMinutes ?? 0,
                                                    numMessagesSent: e.numMessagesSent ?? 0,
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                        }),
                    }),
            ],
        }),
    });
}
var nK = a(270704);
function nB(e) {
    let { voice: t } = e,
        a = Math.round(t?.totalVoiceMinutes ?? 0),
        r = (0, Z.bD)(t?.totalVoiceMinutesPercentile);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: nK.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aT.MicrophoneIcon, children: tb.intl.string(tf.default["3/T12E"]) }),
                    (0, i.jsx)(rJ, { value: a, alignment: "center" }),
                ],
            }),
            (0, i.jsx)(rT, {
                children:
                    null != r
                        ? tb.intl.format(tf.default.RqXsIs, {
                              percent: r,
                              percentHook: (e, t) => (0, i.jsx)(rq, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.Y3poDW, { numMinutes: a }),
            }),
        ],
    });
}
function nV(e) {
    let { peakHour: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: nK.dJ,
                children: [
                    (0, i.jsx)(ry, { icon: aT.MicrophoneIcon, children: tb.intl.string(tf.default.ZCwB8J) }),
                    (0, i.jsx)(r3, { value: t }),
                ],
            }),
            (0, i.jsx)(rT, { children: tb.intl.string(tf.default.huiTne) }),
        ],
    });
}
function nz() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.voice),
        t = (0, g.bG)([u.A], () => (0, Z.Kr)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.voice?.peakHourUtc),
        r = (0, Z.XF)(a)?.value,
        n = !t && null != r;
    return (0, i.jsxs)(ri, {
        children: [
            (0, i.jsx)(e5, {
                animatedSrc:
                    "https://cdn.discordapp.com/assets/content/04746dc04eab575d0168935af2b1b3f97e2e00439f84bd0f0474276e0c5a81dc.png",
                staticSrc:
                    "https://cdn.discordapp.com/assets/content/c4c2d6b631bff3da4e4bb9afffc8f89bc9fb6f76a2fcd824f8a7af83eb7f1e6b.png",
                className: nK.Tp,
            }),
            (0, i.jsx)("div", {
                className: nK.Qs,
                children: n ? (0, i.jsx)(nV, { peakHour: r }) : (0, i.jsx)(nB, { voice: e }),
            }),
        ],
    });
}
function nW(e) {
    let { route: t, onNextStep: a, onPreviousStep: r } = e;
    if (t === C.gr.HOME) return (0, i.jsx)(rV, { onStart: a });
    if (t === C.gr.INTRODUCTION) return (0, i.jsx)(rc, {});
    let { statsScreen: n } = (0, C.UG)(t);
    switch (n) {
        case C.oI.VOICE_INTRO:
            return (0, i.jsx)(nI, {
                icon: aT.MicrophoneIcon,
                title: tb.intl.string(tf.default["/7XYsa"]),
                description: tb.intl.string(tf.default["X8/G/o"]),
            });
        case C.oI.VOICE:
            return (0, i.jsx)(nz, {});
        case C.oI.MESSAGES_INTRO:
            return (0, i.jsx)(nI, {
                icon: aE.ChatIcon,
                title: tb.intl.string(tf.default["2BuyVC"]),
                description: tb.intl.string(tf.default["kF+Y3a"]),
            });
        case C.oI.MESSAGES:
            return (0, i.jsx)(nd, {});
        case C.oI.SERVERS_INTRO:
            return (0, i.jsx)(nI, {
                icon: aC.ServerIcon,
                title: tb.intl.string(aj.default.F0fkrh),
                description: tb.intl.string(tf.default.Xg82Gy),
            });
        case C.oI.SERVERS:
            return (0, i.jsx)(nv, {});
        case C.oI.TOP_SERVER:
            return (0, i.jsx)(nF, {});
        case C.oI.EMOJI_INTRO:
            return (0, i.jsx)(nI, {
                icon: ti.EmojiSlightlySmilingFaceIcon,
                title: tb.intl.string(tf.default.ZTDCIv),
                description: tb.intl.string(tf.default.y8Sr8J),
            });
        case C.oI.EMOJI:
            return (0, i.jsx)(ih, {});
        case C.oI.GAMES_INTRO:
            return (0, i.jsx)(nI, {
                icon: aw.GameControllerIcon,
                title: tb.intl.string(tf.default.HM2fjf),
                description: tb.intl.string(tf.default.LQiFqJ),
            });
        case C.oI.GAMES:
            return (0, i.jsx)(ni, {});
        case C.oI.GAME_TIME:
            return (0, i.jsx)(iU, {});
        case C.oI.SQUAD:
        case C.oI.SIDEKICK:
            return (0, i.jsx)(iR, { route: t, onNextStep: a, onPreviousStep: r });
        case C.oI.SUMMARY:
            return (0, i.jsx)(ny, {});
        case C.oI.SHARE:
            return (0, i.jsx)(rD, {});
        default:
            return null;
    }
}
var nq = a(650809),
    nY = a(428692);
let nX = {
    [C.s9.FACE]: { icon: aT.MicrophoneIcon, label: tb.t.K3lovD },
    [C.s9.OUTFIT]: { icon: aE.ChatIcon, label: tb.t.OIgYlQ },
    [C.s9.HEADWEAR]: { icon: aC.ServerIcon, label: tb.t["7hB4kg"] },
    [C.s9.SHOES]: { icon: ti.EmojiSlightlySmilingFaceIcon, label: tb.t.sMOuuS },
    [C.s9.WEARABLE]: { icon: aw.GameControllerIcon, label: tb.t.URyqtP },
    [C.s9.AURA]: { icon: aA.CalendarIcon, label: tf.default.y2Y1DD },
    [C.s9.ASSEMBLED]: { icon: i_.FriendsIcon, label: tb.t.TdEu5X },
    [C.s9.FINALIZE]: { icon: nq.PaintPaletteIcon, label: tf.default.gmMD2I },
    [C.s9.SUMMARY]: { icon: ro.ExperimentalCheckpointIcon, label: aj.default.y4M1na },
};
function nZ(e) {
    let {
            step: { icon: t, label: a, route: r },
            state: n,
            disabled: s,
            blockedTraitDescriptionId: c,
            sound: d,
            onRouteClick: l,
        } = e,
        o = tb.intl.string(a),
        u = "unlocked" === n,
        {
            onPointerDown: h,
            onKeyDown: f,
            onClickWithSound: b,
        } = aJ({ source: d, onClick: () => l(r), disabled: s || !u });
    return (0, i.jsx)(aK.m, {
        text: "locked" === n ? null : o,
        ariaHidden: !0,
        children: (0, i.jsxs)(im.D, {
            onPointerDown: u ? h : void 0,
            onKeyDown: u ? f : void 0,
            onClick: u ? b : void 0,
            tabIndex: u ? 0 : -1,
            role: "tab",
            "aria-selected": "active" === n,
            className: m()(nY.PM, { [nY.Xj]: "active" === n, [nY.CD]: u, [nY.vk]: u && !s }),
            "aria-label": o,
            "aria-disabled": "locked" === n || (u && s),
            "aria-describedby": u ? c : void 0,
            children: [
                (0, i.jsx)("div", { className: m()(nY.Om, { [nY.hZ]: "locked" !== n }) }),
                (0, i.jsx)(t, { size: "xs", color: "currentColor", className: nY.Kk }),
            ],
        }),
    });
}
function nQ(e) {
    let {
            flow: t,
            stats: a,
            activeRoute: r,
            isRouteBlocked: n,
            isCharacterExiting: s,
            blockedTraitDescriptionId: c,
            onRouteClick: d,
        } = e,
        l = (function (e, t) {
            let a = [];
            for (let r of (0, S.p5)({ flow: e, stats: t })) {
                let { characterStage: e } = (0, C.UG)(r),
                    t = nX[e];
                null != t && a.at(-1)?.stage !== e && a.push({ ...t, stage: e, route: r });
            }
            return a;
        })(t, a),
        { characterStage: o } = (0, C.UG)(r),
        h = l.findIndex((e) => {
            let { stage: t } = e;
            return t === o;
        }),
        [f, b] = p.useState(h);
    h > f && b(h);
    let _ = (0, g.bG)([u.A], () => u.A.isSaving);
    return -1 === h
        ? null
        : (0, i.jsx)("div", {
              className: nY.qB,
              role: "tablist",
              "aria-label": tb.intl.string(tf.default.DyMw85),
              children: l.map((e, t) =>
                  (0, i.jsx)(
                      nZ,
                      {
                          step: e,
                          state: t === h ? "active" : t <= f ? "unlocked" : "locked",
                          disabled: _ || n || s,
                          blockedTraitDescriptionId: c,
                          sound: t < h ? aG : aH,
                          onRouteClick: d,
                      },
                      e.stage,
                  ),
              ),
          });
}
var nJ = a(517782);
function n$() {
    let e = p.useId(),
        t = p.useRef(null);
    return (p.useEffect(() => (A.O.moveTo?.(e, t.current), () => A.O.remove?.(e)), [e]), (0, i.jsx)(v.A, { ref: t }));
}
function n0(e) {
    let t,
        a,
        { onClose: r } = e;
    ((t = (0, g.yK)([u.A], () => {
        let { stats: e, globalStats: t } = u.A,
            a = t?.games;
        if ((0, Z.IH)(e) || null == a)
            return (
                e?.games?.games.map((e) => {
                    let { game: t } = e;
                    return t.id;
                }) ?? []
            );
        let r = [];
        return (
            Q.Jb.forEach((e) => {
                let { list: t } = e,
                    i = a[t][0];
                null != i && r.push(i.id);
            }),
            r
        );
    })),
        p.useEffect(() => {
            (0, X.E)(t);
        }, [t]));
    let n = (0, g.bG)([u.A], () => (0, S.bL)(u.A.stats)),
        [s, c] = (function (e) {
            let [t, a] = p.useState(() =>
                (function (e) {
                    let { character: t, progress: a, stats: r, isCharacterCreatorEnabled: i } = u.A,
                        n = null != t ? C.s9.SUMMARY : a?.stage;
                    return (
                        (0, S.p5)({ flow: e, stats: r, character: t, isCharacterCreatorEnabled: i }).find(
                            (e) => (0, C.UG)(e).characterStage === n,
                        ) ?? C.gr.HOME
                    );
                })(e),
            );
            return (
                p.useEffect(() => {
                    let { characterStage: e } = (0, C.UG)(t);
                    (0, o.l4)(e);
                }, [t]),
                [t, a]
            );
        })(n),
        l = (function (e) {
            let t = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
                [a, r] = p.useState(e),
                [i, n] = p.useState(!1);
            if (e !== a) {
                let i = (0, C.Rq)(a),
                    s = (0, C.Rq)(e);
                (r(e), n(!t && i && s));
            }
            return (
                p.useEffect(() => {
                    if (!i) return;
                    let e = setTimeout(() => n(!1), V.pS.duration);
                    return () => clearTimeout(e);
                }, [i, e]),
                i
            );
        })(s);
    (p.useEffect(() => {
        (h.A.setStepName(s), (0, f.if)(s));
    }, [s]),
        (0, Y.l0)(() => {
            (h.A.stop(), (0, f.i)(h.A.getStepName()));
        }),
        p.useEffect(() => {
            let e = !1;
            function t() {
                e = !0;
            }
            return (
                W.h.subscribe("CHECKPOINT_COMPLETE_SUCCESS", t),
                () => {
                    (W.h.unsubscribe("CHECKPOINT_COMPLETE_SUCCESS", t), e && (0, q.hs)(z.w.CHECKPOINT_COMPLETED));
                }
            );
        }, []),
        (a = (0, g.bG)([d.A], () => d.A.isFocused() && d.A.isVisible())),
        p.useEffect(() => {
            h.A.setForeground(a);
        }, [a]));
    let { characterStage: b, statsScreen: _ } = (0, C.UG)(s),
        A = s === C.gr.HOME || null != _,
        P = A ? V.xk.STATS : l ? V.xk.CUSTOMIZATION_ROUTE_CHANGE : null,
        U = s === C.gr.INTRODUCTION,
        G = (0, C.Rq)(s),
        H = (0, g.bG)([u.A], () => (u.A.fetchState === u.T.SUCCESS ? u.A.stats : void 0)),
        J = (0, g.bG)([u.A], () => u.A.character),
        et = p.useMemo(
            () =>
                (function (e, t) {
                    switch (e) {
                        case C.gr.SUMMARY:
                        case C.gr.SHARE:
                            let a = (0, E.o)(t),
                                { primaryBackgroundColor: r, shadowColor: i } = (0, E.j)(a);
                            return {
                                ...ah,
                                "--custom-checkpoint-primary": r,
                                "--custom-checkpoint-button-border": r,
                                "--custom-checkpoint-button-shadow": i,
                                "--custom-checkpoint-background-gradient-start": r,
                            };
                        default:
                            return ah;
                    }
                })(s, J),
            [s, J],
        ),
        er = (function () {
            let { isMuted: e, volume: t } = (0, g.cf)([u.A], () => ({ isMuted: u.A.isMuted, volume: u.A.volume })),
                a = p.useRef(new Map()),
                r = p.useRef(null),
                i = p.useCallback(() => {
                    (r.current?.(), a.current.forEach((e) => e.pause()));
                }, []);
            return (
                p.useEffect(() => ((a.current = new Map(L.map((e) => [e, new Audio(e)]))), i), [i]),
                p.useEffect(() => {
                    a.current.forEach((a) => {
                        ((a.muted = e), (a.volume = t));
                    });
                }, [e, t]),
                p.useCallback(
                    (e) => {
                        var t;
                        let n;
                        (i(),
                            (t = (e) => {
                                let t = a.current.get(e);
                                null == t || u.A.isMuted || 0 === u.A.volume || ((t.currentTime = 0), t.play());
                            }),
                            (n = []),
                            e.forEach((e) => {
                                let { source: a, delayMs: r } = e;
                                r > 0 ? n.push(setTimeout(() => t(a), r)) : t(a);
                            }),
                            (r.current = () => n.forEach((e) => clearTimeout(e))));
                    },
                    [i],
                )
            );
        })(),
        es = F(),
        ec = (0, j.k0)(s, es),
        el = p.useId(),
        eo = null != ec ? el : void 0,
        eu = p.useCallback(
            (e) => {
                let t = (function (e) {
                    let { previousRoute: t, route: a } = e;
                    if (t === C.gr.SIDEKICK_LEAVE && a === C.gr.SIDEKICK) return null;
                    if (t === C.gr.FINALIZE_CHARACTER && a === C.gr.SUMMARY) return [{ source: R, delayMs: 0 }];
                    let r = [];
                    return (
                        a === C.gr.INTRODUCTION
                            ? (r.push({ source: N, delayMs: 0 }),
                              r.push({ source: y, delayMs: 2500 }),
                              r.push({ source: T, delayMs: 2800 }))
                            : k(t) && D(a)
                              ? r.push({ source: O, delayMs: 0 })
                              : D(t) && k(a) && (r.push({ source: M, delayMs: 0 }), r.push({ source: y, delayMs: 0 })),
                        r
                    );
                })({ previousRoute: s, route: e });
                (null != t && er(t), c(e));
            },
            [s, er, c],
        ),
        eh = p.useCallback(
            (e) => {
                let t = (0, S.SK)({ flow: n, stats: H, currentRoute: s, direction: e });
                if (null == t) {
                    1 === e && r();
                    return;
                }
                eu(t);
            },
            [s, n, eu, r, H],
        ),
        ef = null == (0, S.SK)({ flow: n, stats: H, currentRoute: s, direction: 1 }),
        eb = p.useCallback(() => eh(-1), [eh]),
        ep = p.useCallback(() => eh(1), [eh]),
        {
            isCharacterExiting: e_,
            startExit: em,
            handleExitPlaying: ex,
        } = (function (e) {
            let { onExitPlaying: t, onExitFinished: a } = e,
                r = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
                [i, n] = p.useState("none"),
                s = (0, K.A)(() => {
                    (n("none"), a());
                });
            p.useEffect(() => {
                if ("none" === i) return;
                let e = setTimeout(s, "beaming" === i ? 750 : 2e3);
                return () => clearTimeout(e);
            }, [i, s]);
            let c = (0, K.A)(() => {
                    r ? a() : n("loading_textures");
                }),
                d = (0, K.A)(() => {
                    n((e) => ("loading_textures" === e ? "beaming" : e));
                }),
                l = (0, K.A)(t);
            return (
                p.useEffect(() => {
                    "beaming" === i && l();
                }, [i, l]),
                { isCharacterExiting: "none" !== i, startExit: c, handleExitPlaying: d }
            );
        })({
            onExitPlaying: ee(
                "https://cdn.discordapp.com/assets/content/b1606a891842fe5460194fb2b7eccef78e635523e7109b9adefad72395f32eae.mp3",
            ),
            onExitFinished: ep,
        }),
        eg = p.useCallback(() => eu((0, S.$_)({ flow: n, stats: H })), [n, eu, H]),
        eA = p.useCallback(
            (e) => {
                if (!u.A.isSaving && !e_) {
                    if (null != ec) return void $(ec);
                    eu(e);
                }
            },
            [ec, e_, eu],
        );
    return (0, i.jsx)(w.N, {
        theme: ea.NJ.DARK,
        children: (e) =>
            (0, i.jsx)(x.Jh, {
                children: (0, i.jsxs)("div", {
                    className: m()(e, nJ.kL),
                    style: et,
                    role: "dialog",
                    "aria-modal": !0,
                    "aria-label": tb.intl.string(aj.default["CdU/PF"]),
                    children: [
                        (0, i.jsx)(n$, {}),
                        (0, i.jsxs)("div", {
                            className: nJ.$s,
                            children: [
                                (0, i.jsx)(aU, {}),
                                (0, i.jsx)(en.l, {
                                    size: "sm",
                                    "aria-label": tb.intl.string(tb.t.cpT0Cq),
                                    onClick: r,
                                    children: (0, i.jsx)(I.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            ],
                        }),
                        (0, i.jsx)(e9, {
                            stage: e_ ? C.s9.EXIT : b,
                            hiddenBy: P,
                            onExitPlaying: ex,
                            className: nJ.qd,
                            children:
                                U && (0, i.jsx)(nW, { route: C.gr.INTRODUCTION, onNextStep: ep, onPreviousStep: eb }),
                        }),
                        (0, i.jsx)(ed, {
                            visible: A,
                            enter: V.Jl,
                            exit: V.Jl,
                            hiddenScale: 1.02,
                            keepMounted: !0,
                            className: nJ.qd,
                            style: et,
                            children: (0, i.jsx)(ei, { isVisible: A }),
                        }),
                        (0, i.jsx)(ed, {
                            visible: G && !l && !e_,
                            enter: V.eu,
                            exit: V.T5,
                            className: nJ.qd,
                            children: (0, i.jsx)(aO, { route: s }),
                        }),
                        (0, i.jsx)(ed, {
                            visible: A,
                            enter: V.I7,
                            exit: V.jd,
                            hiddenScale: 1.02,
                            mountAfterDelay: !0,
                            className: nJ.qd,
                            style: et,
                            children: (0, i.jsx)(nW, { route: s, onNextStep: ep, onPreviousStep: eb }),
                        }),
                        (0, i.jsx)(re, {
                            activeRoute: s,
                            blockedTrait: ec,
                            blockedTraitDescriptionId: eo,
                            isCharacterExiting: e_,
                            isLastRoute: ef,
                            onBack: eb,
                            onNext: ep,
                            onCharacterSaved: em,
                            onReplay: eg,
                        }),
                        (0, i.jsx)(tr, { activeRoute: s }),
                        (0, i.jsx)(nQ, {
                            flow: n,
                            stats: H,
                            activeRoute: s,
                            isRouteBlocked: null != ec,
                            isCharacterExiting: e_,
                            blockedTraitDescriptionId: eo,
                            onRouteClick: eA,
                        }),
                        null != ec && (0, i.jsx)(v.A, { id: el, children: (0, j.Cz)(ec) }),
                        (0, i.jsx)(x.P, {}),
                    ],
                }),
            }),
    });
}
var n1 = a(359527);
function n2() {
    if (l._.hasSubscribers(aZ.jej.MODAL_CLOSE)) return (l._.dispatch(aZ.jej.MODAL_CLOSE), !0);
    let e = (0, c.mU)(document.activeElement ?? document.body);
    return !!e?.hasSubscribers(aZ.jej.POPOUT_CLOSE) && (e.dispatch(aZ.jej.POPOUT_CLOSE), !0);
}
async function n3(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (s.xr.getState().fullScreenLayers.some((e) => e.key === n1.p)) return !1;
    let a = await (0, o.nX)(t);
    return a === u.T.ERROR
        ? ((0, n.P0)({ text: tb.intl.string(tb.t.fEptJP), variant: "critical" }), !1)
        : a !== u.T.FETCHING &&
              (h.A.initialize({ isForeground: d.A.isFocused() && d.A.isVisible() }),
              (0, f.lw)(e),
              (0, b.rX)(e),
              (0, s.B8)(
                  (e) => {
                      let { closeLayer: t } = e;
                      return (0, i.jsx)(n0, { onClose: t });
                  },
                  { layerKey: n1.p, onEscape: n2 },
              ),
              !0);
}
