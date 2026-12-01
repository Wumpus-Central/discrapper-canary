a.d(t, { D: () => n2 });
var i,
    r = a(477900),
    n = a(858899),
    s = a(361158),
    c = a(267102),
    d = a(531685),
    l = a(188567),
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
    w = a(43990),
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
    M =
        "https://cdn.discordapp.com/assets/content/aada5b40828140b41a56df82e81783cd43fd60e30ac1eb3c9f93a087b95dcf03.mp3",
    O =
        "https://cdn.discordapp.com/assets/content/04536b9e5b26d0b6e85116ce546b7d5ba97da31e7de7a1e02da262bcd5249bb0.mp3",
    y =
        "https://cdn.discordapp.com/assets/content/82d771ff521a99ea8e26239d2f2e48ae847e39575bc5bce396739b430b8a6fda.mp3",
    L = [N, T, R, M, O, y];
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
            i = (0, G.ki)(U.default.getCurrentUser());
        return Object.values(P.V).filter((r) => {
            let n = e[r];
            return null != n && (0, H.tS)(r, n, { stats: t, hasNitro: i, savedCharacter: a });
        });
    });
}
var K = a(765548),
    B = a(775602),
    z = a(1437),
    V = a(517846),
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
        i = p.useRef(null);
    return (
        p.useEffect(() => {
            i.current = new Audio(e);
        }, [e]),
        p.useEffect(() => {
            null != i.current && ((i.current.muted = t), (i.current.volume = a));
        }, [t, a]),
        p.useCallback(() => {
            let e = i.current;
            t || 0 === a || null == e || ((e.volume = a), (e.currentTime = 0), e.play());
        }, [t, a])
    );
}
var et = a(299619),
    ea = a(818348),
    ei = a(11435);
function er(e) {
    let { isVisible: t } = e,
        a = p.useRef(null),
        i = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        n = t && !i;
    return (
        p.useEffect(() => {
            let e = a.current;
            null != e && (n ? e.play().catch(ea.tE) : e.pause());
        }, [n]),
        p.useEffect(() => {
            i && null != a.current && (a.current.currentTime = 1);
        }, [i]),
        (0, r.jsxs)("div", {
            className: ei.Tp,
            "aria-hidden": !0,
            children: [
                (0, r.jsx)(et.A, {
                    ref: a,
                    className: ei.Ki,
                    src: "https://cdn.discordapp.com/assets/content/a7a4300630ed2733eca4a8bb584c3086a66063d78e2f829faf465d96ff388a93.webm",
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                }),
                (0, r.jsx)("div", { className: ei.D7 }),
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
            exit: i,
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
        j = t ? a : i,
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
    let M = t && !n && T ? 0 : S,
        O = {
            ...(t ? o : I),
            opacity: +!!x,
            transform: x || 1 === c ? void 0 : `scale(${c})`,
            transitionDuration: `${C}ms`,
            transitionDelay: `${M}ms`,
        };
    return (0, r.jsx)("div", {
        ref: f,
        className: m()(l, ec.q, { [ec.R]: !b }),
        style: O,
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
    ej = (((i = {}).SLOT = "slot"), (i.TRAIT = "trait"), (i.LAYOUT = "layout"), (i.ALWAYS = "always"), i);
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
    eM = { columns: 1, rows: 1 },
    eO = { columns: 5, rows: 5 },
    ey = { columns: 6, rows: 8 },
    eL = {
        tex_aura_01_blossom: eO,
        tex_aura_02_prism: eO,
        tex_aura_03_shock: eO,
        tex_aura_04_blaze: eO,
        tex_aura_05_fated: eO,
        tex_aura_06_luster: eO,
        tex_aura_07_bubbly: eO,
        tex_aura_08_spooky: eO,
        tex_aura_09_cursed: eO,
        tex_aura_10_magnetic: eO,
        tex_aura_11_radioactive: eO,
        tex_aura_12_elemental: eO,
        tex_aura_13_shimmer: eO,
        tex_aura_14_witchy: eO,
        tex_wireframe_spritesheet: { columns: 12, rows: 6 },
        tex_wearable_10_sword_spritesheet: { columns: 5, rows: 4 },
        tex_wearable_11_deviantTail_smoke_active_spritesheet: ey,
        tex_wearable_11_deviantTail_smoke_idle_spritesheet: ey,
    },
    ek = [1, 1.25, 1.5, 1.75, 2, 3, 4, 5],
    eD = Math.min(...ek),
    eP = Math.max(...ek);
function eU(e, t, a) {
    let i = a ? (e.startsWith("tex_aura_") || "tex_wireframe_spritesheet" === e ? 1 : eD) : t,
        { url: r, width: n, height: s, widthAt1x: c } = e_[e];
    if (null == c) return r;
    let d = 4096 / Math.max(n, s),
        l = Math.min((i * c) / n, d),
        o = d >= 1 && i >= Math.round(n / c);
    if (l >= 1 || o) return r;
    let { columns: u, rows: h } = eL[e] ?? eM,
        f = u * Math.round((n / u) * l),
        b = h * Math.round((s / h) * l);
    return `${r}?width=${f}&height=${b}`;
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
var ez = a(722872),
    eV = a(574381);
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
            let i = eN.exec(e),
                r = null != i ? eR[i[1].toLowerCase()] : void 0;
            return null != r ? { type: "trait", path: "faceID", riveId: r } : { type: "always" };
        })(e),
        swapKey: (0, eV.un)() ? `${e}-${e_[e].riveId}` : e,
    }));
function eX(e) {
    let { faceID: t, headwearID: a, shoesID: i, wearableID: r, chapterID: n, device: s } = e;
    return p.useMemo(() => {
        var e;
        let c;
        return (
            (e = { faceID: t, headwearID: a, shoesID: i, wearableID: r }),
            (c = new Set()),
            eY.forEach((t) => {
                let { name: a, role: i } = t;
                switch (i.type) {
                    case ej.SLOT:
                        break;
                    case ej.TRAIT:
                        e[i.path] === i.riveId && c.add(a);
                        break;
                    case ej.LAYOUT:
                        i.layouts.includes(s) && c.add(a);
                        break;
                    case ej.ALWAYS:
                        (a !== eW || eq.has(n)) && c.add(a);
                }
            }),
            c
        );
    }, [t, a, i, r, n, s]);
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
var e2 = a(971940);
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
        { stage: i, isHidden: n, onExitPlaying: s } = e,
        c = (0, g.bG)([d.A], () => {
            var e, t;
            let a,
                i = d.A.windowSize();
            return (
                (e = i.width),
                (t = i.height),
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
                    let { stage: t, isHidden: a, traits: i, layout: r, textureScale: n, compactAssets: s = !1 } = e,
                        { base: c, shoes: d, outfit: l, face: o, hat: u, wearable: h, aura: f } = (0, H.XI)(i),
                        b = eI[l],
                        p = {};
                    return (
                        eG.forEach((e) => {
                            let t = Number(e) === b?.riveId ? b.texture : ex;
                            p[`outfit${e}Image`] = eU(t.name, n, s);
                        }),
                        {
                            device: r,
                            chapterID: a && t === C.s9.FACE ? eF[C.s9.IDLE] : eF[t],
                            faceID: o,
                            shoesID: d,
                            headwearID: eg[u],
                            wearableID: eA[h],
                            outfitID: b?.riveId ?? 0,
                            auraImage: eU(ev[f].name, n, s),
                            baseColorImage: eU(ew[c].name, n, s),
                            ...("MobilePortrait" === r && t === C.s9.INTRODUCTION ? eB : eK[r]),
                            ...p,
                        }
                    );
                })({ stage: i, isHidden: n, traits: h, layout: "Desktop", textureScale: l }),
            [i, n, h, l],
        ),
        [_, x] = p.useState(null),
        A = _ ?? b,
        v = _ === b,
        w = (function (e) {
            let {
                    visibleDataBinding: t,
                    requestedDataBinding: a,
                    textureScale: i,
                    preloadedTextureNames: r,
                    compactAssets: n,
                } = e,
                s = (function (e) {
                    let { visibleTextureNames: t, requestedTextureNames: a } = e,
                        [i, r] = p.useState(t),
                        [n, s] = p.useState(t);
                    if (t !== n) {
                        s(t);
                        let e = new Set(i);
                        (t.forEach((t) => e.add(t)), r(e));
                    }
                    return (
                        p.useEffect(() => {
                            let e = setTimeout(() => r(t), 600);
                            return () => clearTimeout(e);
                        }, [t]),
                        p.useMemo(() => new Set([...i, ...a]), [i, a])
                    );
                })({ visibleTextureNames: eX(t), requestedTextureNames: eX(a) });
            return p.useMemo(() => {
                var e;
                let t;
                return (
                    (e = new Set([...s, ...r])),
                    (t = {}),
                    eY.forEach((a) => {
                        let { name: r, swapKey: s } = a,
                            c = e.has(r) ? eU(r, i, n) : ex.url;
                        t[s] = { source: { uri: c } };
                    }),
                    t
                );
            }, [s, r, i, n]);
        })({
            visibleDataBinding: A,
            requestedDataBinding: b,
            textureScale: l,
            preloadedTextureNames: (function (e, t) {
                let [a, i] = p.useState(null),
                    r = eQ[e],
                    n = null != r && (e === a || t),
                    s = n ? e : null;
                return (s !== a && i(s), n ? r : eZ);
            })(i, v),
            compactAssets: !1,
        }),
        {
            assetLoader: I,
            onLoad: E,
            textureManager: j,
        } = (function () {
            let e = p.useRef(new Map()),
                [t, a] = p.useState(null),
                i = p.useCallback((t) => !!t.isImage && t.name in e_ && (e.current.set(t.name, t), !0), []);
            return {
                assetLoader: i,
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
            let { textureManager: t, referencedAssets: a, initialReferencedAssets: i } = e,
                r = p.useRef(new Map()),
                [n, s] = p.useState(i);
            return (
                p.useEffect(() => {
                    r.current = new Map(
                        Object.entries(i ?? {}).map((e) => {
                            let [t, { source: a }] = e;
                            return [t, a.uri];
                        }),
                    );
                }, [t, i]),
                p.useEffect(() => {
                    if (null == t) return;
                    let e = !1;
                    return (
                        (async () => {
                            (await (async function (e) {
                                let { textureManager: t, shownUrls: a, referencedAssets: i, isStale: r } = e,
                                    n = new Map();
                                if (
                                    (Object.entries(i).forEach((e) => {
                                        let [t, { source: i }] = e;
                                        a.get(t) !== i.uri && n.set(t, i.uri);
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
                                    !r())
                                ) {
                                    let e = new Map();
                                    (n.forEach((t, i) => {
                                        let r = s.get(t);
                                        null != r && (e.set(i, r), a.set(i, t));
                                    }),
                                        t.swap(e));
                                }
                                t.release(Array.from(s.values()));
                            })({ textureManager: t, shownUrls: r.current, referencedAssets: a, isStale: () => e }),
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
            dataBinding: M,
            isOutfitPreloaded: O,
            onDataBindingChange: y,
        } = (function (e) {
            var t;
            let { visibleDataBinding: a, requestedDataBinding: i } = e,
                [r, n] = p.useState({}),
                s = (t = i.outfitID) > 0 ? eH[t - 1] : null,
                c = null != s ? i[s] : void 0,
                d = null == s || a?.[s] === c || r[s] === c,
                l = a ?? i;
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
    R && O && _ !== b && x(b);
    let L = i === C.s9.EXIT && v;
    p.useEffect(() => {
        L && s();
    }, [L, s]);
    let k = (function (e) {
            let { stage: t, dataBinding: a } = e,
                i = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
                r = t === C.s9.INTRODUCTION && !i,
                [n, s] = p.useState(+!r),
                [c, d] = p.useState(r);
            return (
                r !== c && (d(r), s(+!r)),
                p.useEffect(() => {
                    if (!r) return;
                    let e = Date.now() + 1800,
                        t = requestAnimationFrame(function a() {
                            let i = Math.max(Math.min(Date.now() - e, 1e3), 0);
                            (s((0, ez.easeOutCubic)(i, 0, 1, 1e3)), i >= 1e3 || (t = requestAnimationFrame(a)));
                        });
                    return () => cancelAnimationFrame(t);
                }, [r]),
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
        })({ stage: i, dataBinding: M }),
        D = p.useMemo(() => ({ ...k, mobileLift: 0, reducedMotion: f }), [k, f]);
    return (0, r.jsx)("div", {
        role: "img",
        "aria-label": (0, eo.O)(h),
        className: m()(e8.dw, { [e8.RK]: null != _ }),
        children: (0, r.jsx)(el.W, {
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
var e9 = a(840527);
function e6(e) {
    let { stage: t, hiddenBy: a, onExitPlaying: i, className: n, children: s } = e,
        c = a === z.xk.STATS,
        d = a === z.xk.CUSTOMIZATION_ROUTE_CHANGE,
        [l, o] = p.useState(c);
    !c && l && o(!1);
    let u = (c && !l) || d,
        { isMountDelayed: h } = (function (e) {
            let [t, a] = p.useState(e);
            return (
                !e && t && a(!1),
                p.useEffect(() => {
                    if (!t) return;
                    let e = setTimeout(() => a(!1), z.Hp);
                    return () => clearTimeout(e);
                }, [t]),
                { isMountDelayed: t }
            );
        })(c),
        f = (0, es.p0)({ value: t, shouldUpdate: !u }) ?? t,
        b = (0, es.p0)({ value: s, shouldUpdate: !u }),
        _ = (0, es.p0)({ value: a, shouldUpdate: null != a }) === z.xk.CUSTOMIZATION_ROUTE_CHANGE;
    return (0, r.jsxs)(ed, {
        visible: null == a,
        enter: _ ? z.pS : z.T9,
        exit: d ? z.pS : z.R9,
        keepMounted: !0,
        onExitComplete: () => {
            c && o(!0);
        },
        className: n,
        children: [
            (0, r.jsx)("div", {
                className: e9.q,
                children: !h && (0, r.jsx)(e7, { stage: f, isHidden: l, onExitPlaying: i }),
            }),
            null != b && (0, r.jsx)("div", { className: e9.q, children: b }),
        ],
    });
}
function e5(e) {
    let { animatedSrc: t, staticSrc: a, className: i } = e,
        n = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion);
    return (0, r.jsx)("img", { src: n ? a : t, alt: "", className: i });
}
var e4 = a(740281),
    te = a(766089),
    tt = a(767988);
let ta = { animatedSrc: te.A, staticSrc: tt.A };
function ti(e) {
    let { activeRoute: t } = e,
        { animatedSrc: a, staticSrc: i } = (0, g.cf)(
            [u.A],
            () => {
                switch (t) {
                    case C.gr.SUMMARY:
                    case C.gr.SHARE:
                        let e = (0, E.o)(u.A.character),
                            { clydeLogoImage: a, clydeLogoStaticImage: i } = (0, E.j)(e);
                        return { animatedSrc: a, staticSrc: i };
                    default:
                        return ta;
                }
            },
            [t],
        );
    return (0, r.jsx)(e5, { animatedSrc: a, staticSrc: i, className: e4.w });
}
var tr = a(756408);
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
    let { children: t, className: a, ...i } = e;
    return (0, r.jsx)(ts.E, { ...i, className: m()(td.Q, a), color: "none", children: t });
}
function to(e) {
    let { children: t, className: a, ...i } = e,
        n = tn();
    return (0, r.jsx)(tc.D, { ...i, ref: n, className: m()(td.Q, a), color: "none", children: t });
}
var tu = a(271427);
function th(e) {
    let { children: t, className: a, style: i } = e;
    return (0, r.jsx)(tl, { tag: "span", variant: "mono-md/bold", className: m()(tu.T, a), style: i, children: t });
}
var tf = a(547507),
    tb = a(792996),
    tp = a(383931);
function t_(e) {
    let { percent: t } = e;
    return (0, r.jsx)(th, {
        className: tp.t,
        children: tb.intl.formatToPlainString(tf.default.fOGKA4, { percent: t }),
    });
}
var tm = a(646692);
function tx(e) {
    let { icon: t, value: a, topPercent: i, children: n } = e,
        s = tn(),
        c =
            null != i
                ? tb.intl.formatToPlainString(tf.default.USo6cU, { value: a, label: n, percent: i })
                : tb.intl.formatToPlainString(tf.default["+CCx/D"], { value: a, label: n });
    return (0, r.jsxs)("div", {
        ref: s,
        role: "heading",
        "aria-level": 2,
        children: [
            (0, r.jsxs)("div", {
                className: tm.dJ,
                "aria-hidden": !0,
                children: [
                    null != i && (0, r.jsx)(t_, { percent: i }),
                    (0, r.jsxs)("div", {
                        className: tm.p,
                        children: [
                            (0, r.jsx)(tl, {
                                variant: "heading-xxl/medium",
                                className: tm.Uq,
                                children: a.toLocaleString(tb.intl.currentLocale),
                            }),
                            (0, r.jsxs)("div", {
                                className: tm.Pf,
                                children: [
                                    (0, r.jsx)(t, { size: "xs", color: "currentColor" }),
                                    (0, r.jsx)(tl, { variant: "heading-xs/semibold", className: tm.QK, children: n }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)(v.A, { children: c }),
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
    let { customizationOption: t, earnedCount: a, totalCount: i } = e;
    return (0, r.jsx)(ts.E, {
        variant: "body-md/medium",
        color: "text-subtle",
        className: tg.k,
        children: tb.intl.format(tA[t], {
            earnedCount: a,
            totalCount: i,
            countHook: (e, t) =>
                (0, r.jsx)(tl, { tag: "span", variant: "mono-md/bold", className: tg.U, children: e }, t),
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
        ? (0, r.jsx)(tS.NitroWheelIcon, { size: "custom", color: tj.A.colors.ICON_SUBTLE, className: tN.d7 })
        : (0, r.jsx)("span", { className: tN.oG, style: a });
}
function tR(e) {
    let {
            traitOption: t,
            groupName: a,
            isSelected: i,
            hideRarity: n,
            onSelectOption: s,
            onHoverOption: c,
            disabled: d = !1,
        } = e,
        { trait: l, optionId: o, rarity: u, asset: h, status: f } = t,
        b = f === tC.eP.LOCKED,
        _ = p.useMemo(() => {
            if (null == h) return null;
            let e = Math.round(80 * (0, eE.A)());
            return `${h}?width=${e}&height=${e}`;
        }, [h]);
    return (0, r.jsxs)("label", {
        className: m()(tN.uK, { [tN.wH]: i, [tN.dv]: (0, j.C5)(t), [tN.xt]: b, [tN.Ns]: f === tC.eP.NITRO_LOCKED }),
        onMouseEnter: () => c(t),
        onFocus: function () {
            c(t);
        },
        children: [
            (0, r.jsx)(v.A, {
                children: (0, r.jsx)("input", {
                    type: "radio",
                    name: a,
                    checked: i,
                    disabled: d,
                    "aria-disabled": d ? void 0 : b,
                    onChange: function () {
                        d || b || s(l, o);
                    },
                    "aria-label": (0, j.v2)(t, { skipRarity: n, skipDescription: !1 }),
                }),
            }),
            null != _ && (0, r.jsx)("img", { src: _, alt: "", draggable: !1, className: tN.Sl }),
            !n && null != u && (0, r.jsx)(tT, { rarity: u }),
        ],
    });
}
var tM = a(541170),
    tO = a(974862),
    ty = a(142389),
    tL = a(211235),
    tk = a(230532),
    tD = a(110601),
    tP = a(917970);
function tU(e) {
    let { customizationOption: t, traitOptions: a, selectedOption: i, onSelectOption: n, disabled: s = !1 } = e,
        c = p.useId(),
        d = !(0, j.Ux)(t),
        l = ee(
            "https://cdn.discordapp.com/assets/content/fc5527a1a369d8982c6e6fa588f732c7c5364ff00ddd0cf51646f05ad423af36.mp3",
        ),
        o = ee(tw);
    ((0, Y.Ay)(() => {
        [tO, tP, ty, tL, tD, tk].forEach((e) => (0, tI.N)(e));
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
                (l(), e1({ hoveredOption: e.optionId !== i?.optionId ? e : void 0, isDelayed: !0 }));
            },
            [l, i],
        );
    return (0, r.jsx)("div", {
        onMouseLeave: () => e1({ hoveredOption: void 0 }),
        children: (0, r.jsx)("div", {
            role: "radiogroup",
            "aria-label": (0, j.cq)(t),
            className: tM.V,
            onBlur: (e) => {
                e.currentTarget.contains(e.relatedTarget) ||
                    e.currentTarget.matches(":hover") ||
                    e1({ hoveredOption: void 0 });
            },
            children: a.map((e) =>
                (0, r.jsx)(
                    tR,
                    {
                        traitOption: e,
                        groupName: c,
                        isSelected: e.optionId === i?.optionId,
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
    return (0, r.jsx)(th, { className: tK.q, style: a, children: tb.intl.string(Q.iG[t]) });
}
var tz = a(829870);
function tV(e) {
    let { title: t, rarity: a, description: i } = e;
    return (0, r.jsxs)("div", {
        className: tz.z,
        children: [
            (0, r.jsxs)("div", {
                className: tz.D,
                children: [
                    (0, r.jsx)(ts.E, { tag: "div", variant: "heading-sm/semibold", color: "text-strong", children: t }),
                    null != a && (0, r.jsx)(tB, { rarity: a }),
                ],
            }),
            null != i && (0, r.jsx)(ts.E, { variant: "body-md/medium", color: "text-subtle", children: i }),
        ],
    });
}
function tW(e) {
    return e.status !== tC.eP.NITRO_LOCKED
        ? (0, j.Oq)(e)
        : tb.intl.format(tf.default.E6AfCb, {
              subscribeHook: (e, t) =>
                  (0, r.jsx)(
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
        i = e$((e) => e.hoveredOption) ?? a;
    return null == i
        ? null
        : (0, r.jsx)(tV, { title: i.getName(), rarity: (0, j.Ux)(t) ? i.rarity : void 0, description: tW(i) });
}
var tY = a(509063);
function tX(e) {
    let { children: t, details: a } = e;
    return (0, r.jsxs)("div", {
        className: tY.Nz,
        children: [
            (0, r.jsx)("div", { className: tY.fF, children: t }),
            null != a && (0, r.jsx)("div", { className: tY.zH, children: a }),
        ],
    });
}
let tZ = [tE.K.ULTRA, tE.K.EPIC, tE.K.RARE, tE.K.COMMON, tE.K.DEFAULT];
var tQ = a(51104);
function tJ(e) {
    let { rarity: t, isSavedOption: a, visibleRarities: i, hasNitroSubscription: r } = e;
    return a
        ? tC.eP.UNLOCKED
        : null == t || i.has(t)
          ? t !== tE.K.NITRO || r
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
            selectedOptionId: i,
            savedOptionId: r,
            onSelectOption: n,
        } = (function (e) {
            let { customizationOption: t, onSelectOption: a } = e,
                i = j.hw[t],
                { selectedOptionId: r, savedOptionId: n } = (0, g.cf)([u.A], () => ({
                    selectedOptionId: t$(t, u.A.selectedCharacterTraits[i]),
                    savedOptionId: t$(t, u.A.character?.[i]),
                })),
                s = p.useCallback(
                    (e, t) => {
                        if (t === r) return;
                        let i = (0, H.$C)(e, t),
                            s = tJ({
                                rarity: i,
                                isSavedOption: n === t,
                                visibleRarities: (0, H.mf)(e, u.A.stats),
                                hasNitroSubscription: (0, G.ki)(U.default.getCurrentUser()),
                            });
                        ((0, f.dw)(e, t, s, i), a(e, t));
                    },
                    [a, n, r],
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
                })(t, r),
                selectedOptionId: r,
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
            let { customizationOption: t, savedOptionId: a, rarityOrder: i, optionIds: r } = e,
                n = (0, g.bG)([u.A], () => u.A.stats),
                s = (0, g.bG)([U.default], () => (0, G.ki)(U.default.getCurrentUser())),
                c = p.useMemo(() => (0, j.p8)(i), [i]);
            return p.useMemo(() => {
                let e = j.hw[t],
                    i = t === j.v7.OUTFIT_COLOR ? tQ.x : tQ.$[e],
                    d = (0, H.mf)(e, n),
                    l = [],
                    o = 0,
                    u = 0;
                for (let t of r ?? H.Rk[e]) {
                    let r = (0, H.$C)(e, t),
                        n = tJ({ rarity: r, isSavedOption: a === t, visibleRarities: d, hasNitroSubscription: s }),
                        c = n === tC.eP.UNLOCKED && (r !== tE.K.NITRO || s);
                    (null != r && o++,
                        null != r && c && u++,
                        l.push({
                            trait: e,
                            optionId: t,
                            asset: H.qM[e][t]?.thumbnail,
                            rarity: r,
                            status: n,
                            getName: () => {
                                let e = i[t];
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
            }, [t, s, r, c, a, n]);
        })({ customizationOption: t, savedOptionId: r, rarityOrder: Q.FG, optionIds: a }),
        h = p.useMemo(
            () =>
                c.find((e) => {
                    let { optionId: t } = e;
                    return t === i;
                }) ?? c[0],
            [i, c],
        );
    return (
        !(function (e) {
            let { availableTraitOptions: t, selectedOptionId: a, onSelectOption: i, isPaused: r = !1 } = e,
                n = p.useMemo(
                    () =>
                        (function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random,
                                a = e.filter((e) => {
                                    let { status: t, rarity: a } = e;
                                    return t === tC.eP.UNLOCKED && a !== tE.K.NITRO;
                                });
                            for (let e of tZ) {
                                let i = a.filter((t) => t.rarity === e);
                                if (1 === i.length) return i[0];
                                if (i.length > 1) return i[Math.floor(t() * i.length)];
                            }
                            return a[0];
                        })(t),
                    [t],
                ),
                s = t.some((e) => e.optionId === a);
            p.useEffect(() => {
                r || s || (null != n && i(n.trait, n.optionId));
            }, [n, s, i, r]);
        })({ availableTraitOptions: c, selectedOptionId: i, onSelectOption: o.IB }),
        { traitOptions: s, selectedOption: h, totalCount: d, earnedCount: l, onSelectOption: n }
    );
}
function t1(e) {
    let { customizationOption: t } = e,
        {
            traitOptions: a,
            selectedOption: i,
            totalCount: n,
            earnedCount: s,
            onSelectOption: c,
        } = t0({ customizationOption: t });
    return (0, r.jsxs)(tX, {
        details: (0, r.jsx)(tq, { customizationOption: t, selectedOption: i }),
        children: [
            (0, r.jsx)(tv, { customizationOption: t, earnedCount: s, totalCount: n }),
            (0, r.jsx)(tU, { customizationOption: t, traitOptions: a, selectedOption: i, onSelectOption: c }),
        ],
    });
}
var t2 = a(71678);
function t3(e) {
    let { children: t, className: a } = e;
    return (0, r.jsx)("div", { className: m()(t2.n, a), children: t });
}
function t8() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.emojis);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: tr.EmojiSlightlySmilingFaceIcon,
                value: Math.round(e?.numEmojisSent ?? 0),
                topPercent: (0, Z.bD)(e?.numEmojisSentPercentile),
                children: tb.intl.string(tf.default.ZTDCIv),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.SHOES }),
        ],
    });
}
var t7 = a(937383);
function t9(e) {
    let { selectedOption: t } = e,
        a = e$((e) => e.hoveredOption) ?? t;
    return null == a
        ? null
        : (0, r.jsx)(tV, {
              title: (0, r.jsxs)(r.Fragment, {
                  children: [
                      a.getName(),
                      " ",
                      (0, r.jsxs)(ts.E, {
                          tag: "span",
                          variant: "heading-sm/semibold",
                          color: "text-subtle",
                          children: [
                              (0, r.jsx)("span", { "aria-hidden": !0, children: "/ " }),
                              (0, r.jsx)(v.A, { children: ", " }),
                              (0, j.hV)(a.optionId),
                          ],
                      }),
                  ],
              }),
              description: tW(a),
          });
}
function t6(e) {
    let { disabled: t } = e,
        { traitOptions: a, selectedOption: i, onSelectOption: n } = t0({ customizationOption: j.v7.OUTFIT_COLOR });
    return (0, r.jsx)(tX, {
        details: (0, r.jsx)(t9, { selectedOption: i }),
        children: (0, r.jsx)(tU, {
            customizationOption: j.v7.OUTFIT_COLOR,
            traitOptions: a,
            selectedOption: i,
            onSelectOption: n,
            disabled: t,
        }),
    });
}
function t5() {
    return (0, r.jsx)(tX, {
        children: (0, r.jsx)(tV, {
            title: tb.intl.string(tf.default.zsYYN1),
            description: tb.intl.string(tf.default.BkuqWx),
        }),
    });
}
function t4(e) {
    let { lastColorwayIdByOutfitId: t, disabled: a } = e,
        { traitOptions: i, selectedOption: n, onSelectOption: s } = t0({ customizationOption: j.v7.OUTFIT }),
        c = p.useMemo(() => (0, j.G5)(i, t), [t, i]);
    return (0, r.jsx)(tX, {
        details: (0, r.jsx)(tq, { customizationOption: j.v7.OUTFIT, selectedOption: n }),
        children: (0, r.jsx)(tU, {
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
        { traitOptions: i, selectedOption: n, onSelectOption: s } = t0({ customizationOption: t });
    return (0, r.jsx)(tX, {
        details: (0, r.jsx)(tq, { customizationOption: t, selectedOption: n }),
        children: (0, r.jsx)(tU, {
            customizationOption: t,
            traitOptions: i,
            selectedOption: n,
            onSelectOption: s,
            disabled: a,
        }),
    });
}
function at(e) {
    let { customizationOption: t, lastColorwayIdByOutfitId: a, disabled: i } = e;
    switch (t) {
        case j.v7.OUTFIT:
            return (0, r.jsx)(t4, { lastColorwayIdByOutfitId: a, disabled: i });
        case j.v7.OUTFIT_COLOR:
            return (0, r.jsx)(t6, { disabled: i });
        default:
            return (0, r.jsx)(ae, { customizationOption: t, disabled: i });
    }
}
function aa(e) {
    let { id: t, customizationOption: a, disabled: i } = e,
        n = (function () {
            let e = (0, g.bG)([u.A], () => u.A.selectedCharacterTraits[P.V.OUTFIT]),
                [t, a] = p.useState(new Map()),
                i = null != e ? (0, H.FA)(e) : void 0;
            return (null != e && null != i && t.get(i) !== e && a(new Map(t).set(i, e)), t);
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
    return (0, r.jsx)("div", {
        role: "tabpanel",
        id: t,
        "aria-label": (0, j.cq)(a),
        tabIndex: s ? 0 : void 0,
        className: t7.n,
        children: s
            ? (0, r.jsx)(t5, {})
            : (0, r.jsx)(at, { customizationOption: a, lastColorwayIdByOutfitId: n, disabled: i }),
    });
}
var ai = a(265872),
    ar = a(320448),
    an = a(315710),
    as = a(444927);
let ac = { width: 180, height: 240 },
    ad = { width: 220, height: 293 };
function al(e, t) {
    let { width: a, height: i } = e;
    return {
        "--custom-checkpoint-game-art-width": t,
        "--custom-checkpoint-game-art-height": `calc(var(--custom-checkpoint-game-art-width) * ${i} / ${a})`,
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
            activeCustomizationOption: i,
            returnRef: n,
            onSelectOption: s,
            onClose: c,
            focusMenu: d,
            onMouseEnter: l,
            onMouseLeave: o,
        } = e,
        u = p.useRef([]),
        h = (0, as.A)(() => Math.max(a.indexOf(i), 0)),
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
        (0, r.jsx)("div", {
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
                (0, r.jsx)(
                    "button",
                    {
                        ref: (e) => {
                            u.current[t] = e;
                        },
                        type: "button",
                        role: "menuitemradio",
                        "aria-checked": e === i,
                        tabIndex: -1,
                        className: m()(af.AS, { [af.dT]: f === t }),
                        onFocus: () => b(t),
                        onMouseEnter: (e) => {
                            (b(t), d && e.currentTarget.focus());
                        },
                        onClick: () => s(e),
                        children: (0, r.jsx)(ts.E, {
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
            activeCustomizationOption: i,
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
            let { activeCustomizationOption: t, onSelectOption: a, blockedTrait: i, disabled: r } = e,
                n = p.useRef(null),
                s = p.useRef(null),
                c = j.kB.includes(t),
                d = (function (e) {
                    let t = j.kB.includes(e),
                        [a, i] = p.useState(t ? e : null);
                    return (t && a !== e && i(e), a);
                })(t),
                l = r || null != i,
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
                    null != i ? $(i) : r || (m(), u(!0), f(!0));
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
        })({ activeCustomizationOption: i, onSelectOption: n, blockedTrait: d, disabled: l }),
        S = h ? "more" : i,
        { tabListRef: C, focusAdjacentTab: N } =
            ((t = [...j.IS, "more"]),
            {
                tabListRef: (a = p.useRef(null)),
                focusAdjacentTab: function (e, i) {
                    let r = (function (e, t, a) {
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
                    })(t.indexOf(e), t.length, i);
                    return (a.current?.querySelectorAll('[role="tab"]')[r]?.focus(), t[r]);
                },
            }),
        T = p.useId(),
        R = null != d ? T : void 0,
        M = null != f ? (0, j.cq)(f) : null;
    function O(e) {
        null != d ? $(d) : l || (n(e), g());
    }
    function y(e) {
        "more" !== e ? O(e) : null != f && O(f);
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
    return (0, r.jsxs)("div", {
        ref: C,
        role: "tablist",
        "aria-label": tb.intl.string(tf.default.Zl5vPW),
        className: a_.vR,
        children: [
            j.IS.map((e) => {
                let t = (0, j.cq)(e);
                return (0, r.jsx)(
                    "button",
                    {
                        ...k(e),
                        "aria-label": t,
                        children: (0, r.jsx)(ts.E, {
                            tag: "span",
                            variant: "heading-sm/semibold",
                            color: "none",
                            children: t,
                        }),
                    },
                    e,
                );
            }),
            (0, r.jsx)(ai.Y, {
                targetElementRef: o,
                shouldShow: b,
                onRequestOpen: x,
                onRequestClose: A,
                position: "right",
                align: "top",
                spacing: 8,
                renderPopout: () =>
                    (0, r.jsx)(ab, {
                        menuRef: u,
                        options: j.kB,
                        activeCustomizationOption: i,
                        returnRef: o,
                        focusMenu: _,
                        onMouseEnter: I,
                        onMouseLeave: E,
                        onSelectOption: w,
                        onClose: g,
                    }),
                children: (e) =>
                    (0, r.jsxs)("button", {
                        ...e,
                        ...k("more"),
                        ref: o,
                        "aria-label":
                            null != M
                                ? tb.intl.formatToPlainString(tf.default.QX1VPx, { category: M })
                                : tb.intl.string(tf.default.jepsQ6),
                        "aria-haspopup": "menu",
                        "aria-expanded": b,
                        onMouseEnter: I,
                        onMouseLeave: E,
                        children: [
                            (0, r.jsx)(ts.E, {
                                tag: "span",
                                variant: "heading-sm/semibold",
                                color: "none",
                                children: M ?? tb.intl.string(tf.default["iXpQc+"]),
                            }),
                            (0, r.jsx)(ar.ChevronSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
                        ],
                    }),
            }),
            null != d && (0, r.jsx)(v.A, { id: T, children: (0, j.Cz)(d) }),
        ],
    });
}
var ax = a(195464);
function ag() {
    let e = p.useId(),
        t = p.useId(),
        [a, i] = p.useState(j.v7.BASE),
        n = F().find((e) => e === j.hw[a]),
        s = (0, g.bG)([u.A], () => u.A.isSaving),
        c = tn();
    return (0, r.jsxs)(t3, {
        className: ax.nj,
        children: [
            (0, r.jsx)(tc.D, {
                ref: c,
                variant: "heading-xl/medium",
                color: "none",
                className: ax.DD,
                children: tb.intl.string(tf.default["q2nj/Z"]),
            }),
            (0, r.jsxs)("div", {
                className: ax.ho,
                children: [
                    (0, r.jsx)(am, {
                        tabIdPrefix: e,
                        panelId: t,
                        activeCustomizationOption: a,
                        onSelectOption: i,
                        blockedTrait: n,
                        disabled: s,
                    }),
                    (0, r.jsx)(aa, { id: t, customizationOption: a, disabled: s }),
                ],
            }),
        ],
    });
}
var aA = a(81466);
function av() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: aA.CalendarIcon,
                value: Math.round(e?.totalDaysPlayed ?? 0),
                topPercent: (0, Z.bD)(e?.totalDaysPlayedPercentile),
                children: tb.intl.string(tf.default["4N5p4D"]),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.AURA }),
        ],
    });
}
var aw = a(687966);
function aI() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: aw.GameControllerIcon,
                value: Math.round(e?.totalGamesPlayed ?? 0),
                topPercent: (0, Z.bD)(e?.totalGamesPlayedPercentile),
                children: tb.intl.string(tf.default.HM2fjf),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.WEARABLE }),
        ],
    });
}
var aE = a(534890),
    aj = a(298533);
function aS() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.messages);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: aE.ChatIcon,
                value: Math.round(e?.numMessagesSent ?? 0),
                topPercent: (0, Z.bD)(e?.numMessagesSentPercentile),
                children: tb.intl.string(aj.default.wWKySP),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.OUTFIT }),
        ],
    });
}
var aC = a(664121);
function aN() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds[0]);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: aC.ServerIcon,
                value: Math.round(e?.numDaysInteracted ?? 0),
                topPercent: (0, Z.bD)(e?.numDaysInteractedPercentile),
                children: tb.intl.string(tf.default["M+a+t1"]),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.HAT }),
        ],
    });
}
var aT = a(831544);
function aR() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.voice),
        t = Math.round(e?.totalVoiceMinutes ?? 0);
    return (0, r.jsxs)(t3, {
        children: [
            (0, r.jsx)(tx, {
                icon: aT.MicrophoneIcon,
                value: t,
                topPercent: (0, Z.bD)(e?.totalVoiceMinutesPercentile),
                children: tb.intl.string(tf.default["3/T12E"]),
            }),
            (0, r.jsx)(t1, { customizationOption: j.v7.FACE }),
        ],
    });
}
function aM(e) {
    let { route: t } = e;
    switch (t) {
        case C.gr.VOICE_FACE:
            return (0, r.jsx)(aR, {});
        case C.gr.MESSAGES_OUTFIT:
            return (0, r.jsx)(aS, {});
        case C.gr.SERVERS_HEADWEAR:
            return (0, r.jsx)(aN, {});
        case C.gr.EMOJI_SHOES:
            return (0, r.jsx)(t8, {});
        case C.gr.GAMES_WEARABLE:
            return (0, r.jsx)(aI, {});
        case C.gr.GAME_TIME_AURA:
            return (0, r.jsx)(av, {});
        case C.gr.FINALIZE_CHARACTER:
            return (0, r.jsx)(ag, {});
        default:
            return null;
    }
}
var aO = a(358618),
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
        i = p.useRef(null),
        [n, s] = p.useState(!1),
        [c, d] = p.useState(!1),
        [l, h] = p.useState(!1),
        [f, b] = p.useState(!1),
        _ = p.useRef(null),
        m = p.useRef(!1),
        x = t ? 0 : Math.round(100 * e),
        A = !f && (n || c || l),
        v = 0 === x ? aO.VoiceXIcon : x > 50 ? ay.VoiceNormalIcon : aL.VoiceLowIcon;
    (p.useLayoutEffect(() => {
        null != i.current && (i.current.volume = e);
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
    return (0, r.jsxs)("div", {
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
            (0, r.jsx)(en.l, {
                size: "sm",
                className: A ? aD.Gg : void 0,
                "aria-label": tb.intl.string(t ? aj.default.GN0uv6 : aj.default.pjF33X),
                onClick: o.K8,
                children: (0, r.jsx)(v, { size: "xs", color: "currentColor" }),
            }),
            A
                ? (0, r.jsx)("div", {
                      className: aD.xJ,
                      children: (0, r.jsx)(ak.A, {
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
            (0, r.jsx)("audio", {
                ref: i,
                autoPlay: !0,
                loop: !0,
                muted: t,
                children: (0, r.jsx)("source", {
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
    az = a(935286),
    aV = a(405433),
    aW = a(289873),
    aq = a(621466),
    aY = a(192308);
function aX(e, t) {
    let a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    p.useEffect(() => {
        if (!a) return (window.addEventListener("keydown", i), () => window.removeEventListener("keydown", i));
        function i(a) {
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
    let { source: t, onClick: a, disabled: i = !1 } = e,
        r = ee(t),
        n = p.useRef(!1);
    function s() {
        i || r();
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
    let { "aria-label": t, "aria-describedby": a, icon: i, onClick: n, disabled: s = !1 } = e,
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
        (0, r.jsx)(en.l, {
            onPointerDown: d,
            onKeyDown: l,
            onClick: o,
            size: "md",
            className: m()(a$.A4, a$.aX),
            "aria-disabled": s,
            "aria-describedby": a,
            "aria-label": t,
            children: (0, r.jsx)(i, { color: "currentColor" }),
        })
    );
}
function a1(e) {
    let {
            "aria-label": t,
            "aria-describedby": a,
            children: i,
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
        (0, r.jsx)(en.f, {
            onPointerDown: o,
            onKeyDown: u,
            onClick: h,
            size: s,
            className: m()(a$.A4, a$.K2, c),
            "aria-disabled": d,
            "aria-describedby": a,
            "aria-label": t,
            children: i,
        })
    );
}
function a2(e) {
    let { "aria-describedby": t, onClick: a, disabled: i } = e;
    return (0, r.jsx)(a0, {
        "aria-label": tb.intl.string(tb.t["13/7kX"]),
        "aria-describedby": t,
        icon: aF.ArrowSmallLeftIcon,
        onClick: a,
        disabled: i,
    });
}
function a3(e) {
    let { onClick: t } = e,
        { onPointerDown: a, onKeyDown: i, onClickWithSound: n } = aJ({ source: aH, onClick: t });
    return (0, r.jsx)(aK.m, {
        text: tb.intl.string(tf.default.cWdGf9),
        ariaHidden: !0,
        children: (0, r.jsx)(en.l, {
            onPointerDown: a,
            onKeyDown: i,
            onClick: n,
            size: "md",
            className: m()(a$.A4, a$.eZ),
            "aria-label": tb.intl.string(tf.default.cWdGf9),
            children: (0, r.jsx)(aB.RetryIcon, { color: "currentColor" }),
        }),
    });
}
function a8(e) {
    let { "aria-describedby": t, onClick: a, disabled: i } = e;
    return (0, r.jsx)(a1, {
        size: "md",
        "aria-label": tb.intl.string(tb.t.PDTjLN),
        "aria-describedby": t,
        onClick: a,
        disabled: i,
        children: (0, r.jsx)(az.ArrowSmallRightIcon, { color: "currentColor" }),
    });
}
function a7(e) {
    let { onClick: t, disabled: a } = e;
    return (0, r.jsxs)(a1, {
        size: "custom",
        className: a$.GA,
        "aria-label": tb.intl.string(tb.t.i4jeWR),
        onClick: t,
        disabled: a,
        children: [
            (0, r.jsx)(tl, { variant: "mono-md/normal", className: a$.Pf, children: tb.intl.string(tb.t.i4jeWR) }),
            (0, r.jsx)(az.ArrowSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
function a9(e) {
    let { onClick: t, disabled: a } = e;
    return (0, r.jsxs)(a1, {
        size: "custom",
        className: m()(a$.GA, a$.Bq),
        "aria-label": tb.intl.string(tb.t.RDE0Sc),
        onClick: t,
        disabled: a,
        children: [
            (0, r.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: a$.Pf,
                children: tb.intl.string(tb.t.RDE0Sc),
            }),
            (0, r.jsx)(aV.ShareIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
function a6(e) {
    let { onBack: t, isRouteBlocked: a, isCharacterExiting: i, blockedTraitDescriptionId: n } = e,
        s = (0, g.bG)([u.A], () => u.A.isSaving);
    return (0, r.jsx)(a2, {
        "aria-describedby": n,
        onClick: function () {
            s || t();
        },
        disabled: s || a || i,
    });
}
function a5(e) {
    let { onSaved: t, navigate: a, isRouteBlocked: i, isCharacterExiting: s, blockedTraitDescriptionId: c } = e,
        d = (0, g.bG)([u.A], () => u.A.isSaving),
        l = d || i || s;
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
        (0, r.jsxs)(en.f, {
            onPointerDown: p,
            onKeyDown: _,
            onClick: x,
            size: "custom",
            className: m()(a$.A4, a$.K2, a$.GA),
            "aria-disabled": l,
            "aria-describedby": c,
            "aria-label": tb.intl.string(tb.t["R3BPH+"]),
            children: [
                (0, r.jsx)(ts.E, {
                    variant: "mono-md/normal",
                    color: "none",
                    className: a$.Pf,
                    children: tb.intl.string(tb.t["R3BPH+"]),
                }),
                d
                    ? (0, r.jsx)(aW.y, { type: aW.t.SPINNING_CIRCLE_SIMPLE, className: a$.u1, itemClassName: a$.$N })
                    : (0, r.jsx)(az.ArrowSmallRightIcon, { size: "refresh_sm", color: "currentColor" }),
            ],
        })
    );
}
function a4(e) {
    let {
            activeRoute: t,
            blockedTrait: a,
            blockedTraitDescriptionId: i,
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
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(a6, {
                        onBack: () => f(c),
                        isRouteBlocked: u,
                        isCharacterExiting: n,
                        blockedTraitDescriptionId: i,
                    }),
                    (0, r.jsx)(a5, {
                        onSaved: l,
                        navigate: f,
                        isRouteBlocked: u,
                        isCharacterExiting: n,
                        blockedTraitDescriptionId: i,
                    }),
                ],
            });
        case C.gr.SUMMARY:
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(a2, { onClick: () => h(c) }),
                    (0, r.jsx)(a3, { onClick: () => h(o) }),
                    s ? (0, r.jsx)(a7, { onClick: () => h(d) }) : (0, r.jsx)(a9, { onClick: () => h(d) }),
                ],
            });
        case C.gr.SHARE:
            return (0, r.jsxs)(r.Fragment, {
                children: [(0, r.jsx)(a2, { onClick: () => h(c) }), (0, r.jsx)(a7, { onClick: () => h(d) })],
            });
        default:
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(a2, { "aria-describedby": i, onClick: () => f(c), disabled: u }),
                    (0, r.jsx)(a8, { "aria-describedby": i, onClick: () => f(d), disabled: u }),
                ],
            });
    }
}
function ie(e) {
    return (0, r.jsx)(ed, {
        visible: !e.isCharacterExiting,
        enter: z.I7,
        exit: z.T5,
        keepMounted: !0,
        children: (0, r.jsx)(a4, { ...e }),
    });
}
function it(e) {
    let { className: t } = e;
    return (0, r.jsx)(e5, {
        animatedSrc:
            "https://cdn.discordapp.com/assets/content/02e9ae4cdbec0b2adef22c9a5659f5c7340e399cc8932e8af6d41e62a37644ae.png",
        staticSrc:
            "https://cdn.discordapp.com/assets/content/f08be0abd0d224b5f7e1e5d6c1ef8e4d24cddcb712e2c624dcc6ea3d136818d5.png",
        className: t,
    });
}
var ia = a(771639);
let ii = { "--custom-checkpoint-screen-vertical-inset": "88px" };
function ir(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: ia.n, style: ii, children: t });
}
var is = a(639331);
let ic = {
    "--custom-checkpoint-intro-fade-in-delay": "1800ms",
    "--custom-checkpoint-intro-fade-in-duration": "1000ms",
};
function id() {
    let e = (0, g.bG)([u.A], () => u.A.fetchState !== u.T.SUCCESS || null != u.A.stats),
        t = tn();
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: is.Qs,
            style: ic,
            children: [
                (0, r.jsxs)("div", {
                    ref: t,
                    className: is.Ok,
                    role: "heading",
                    "aria-level": 2,
                    children: ["2026", !e && (0, r.jsx)(it, { className: is.gi })],
                }),
                (0, r.jsxs)("div", {
                    className: is.eH,
                    children: [
                        (0, r.jsx)(tl, {
                            tag: "p",
                            variant: "heading-xl/medium",
                            children: tb.intl.string(e ? tf.default["7YmUVu"] : tf.default["Fyr+NW"]),
                        }),
                        !e &&
                            (0, r.jsx)(tl, {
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
var il = a(675970),
    io = a(559106),
    iu = a(32880),
    ih = a(366056),
    ib = a(878358),
    ip = a(142617),
    i_ = a(819648),
    im = a(288610),
    ix = a(564218);
let ig = i_.So / 224;
function iA(e) {
    let { checkpointData: t, generateImageRef: a, rejectImage: i } = e,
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
                        t || i(e);
                        return;
                    }
                    t || a(e);
                })(e),
                () => {
                    t = !0;
                }
            );
        }, [a, i]),
        (0, r.jsx)("div", { ref: n, children: (0, r.jsx)(ib.A, { checkpointData: t, scale: ig, animate: !1 }) })
    );
}
var iv = a(292801),
    iw = a(155718),
    iI = a(294454),
    iE = a(489414),
    ij = a(383233),
    iS = a(557716);
function iC(e) {
    let { cardType: t, checkpointData: a } = e,
        {
            onPointerDown: i,
            onKeyDown: s,
            onClickWithSound: c,
        } = aJ({
            source: aH,
            onClick: function () {
                (0, iI.fO)({
                    message: new ij.Ay({
                        content: "",
                        components: [{ type: iw.I5.CHECKPOINT_CARD, id: (0, iE.X1)(0), checkpointData: a }],
                    }),
                    source: "checkpoint",
                    customSendHandler: async (e, a, i) => {
                        let { withMessage: r } = a;
                        i(!0);
                        try {
                            (await (0, o.jA)(e, r ?? "", t),
                                (0, f.Pe)(t),
                                (0, iI.Be)(),
                                (0, n.P0)({ text: tb.intl.string(tb.t.kwmYkt), variant: "success" }));
                        } catch {
                            (0, n.P0)({ text: tb.intl.string(tb.t.iufib1), variant: "critical" });
                        } finally {
                            i(!1);
                        }
                    },
                });
            },
        });
    return (0, r.jsxs)(en.f, {
        onPointerDown: i,
        onKeyDown: s,
        onClick: c,
        size: "custom",
        className: iS.s,
        "aria-label": tb.intl.string(tb.t.I3ltXO),
        children: [
            (0, r.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: iS.R,
                children: tb.intl.string(tb.t.I3ltXO),
            }),
            (0, r.jsx)(iv.ArrowAngleRightUpIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
var iN = a(677059);
function iT(e) {
    let { children: t } = e;
    return (0, r.jsx)(tl, { variant: "heading-xxl/medium", className: iN.h, children: t });
}
function iR(e) {
    let { accessibilityLabel: t, className: a, children: i, ref: n } = e;
    return (0, r.jsxs)("div", {
        ref: n,
        role: "heading",
        "aria-level": 2,
        children: [
            (0, r.jsx)("div", { className: a, "aria-hidden": !0, children: i }),
            (0, r.jsx)(v.A, { children: t }),
        ],
    });
}
var iM = a(100391);
function iO(e) {
    let { icon: t, children: a } = e;
    return (0, r.jsxs)("div", {
        className: iM.D,
        children: [
            (0, r.jsx)(t, { size: "md", color: "currentColor" }),
            (0, r.jsx)(tl, { variant: "heading-lg/semibold", className: iM.Q, children: a }),
        ],
    });
}
function iy(e) {
    let { icon: t, children: a } = e;
    return (0, r.jsxs)("div", {
        className: iM.D,
        children: [
            (0, r.jsx)(t, { size: "md", color: "currentColor" }),
            (0, r.jsx)(to, { variant: "heading-lg/semibold", className: iM.Q, children: a }),
        ],
    });
}
var iL = a(456410);
function ik(e) {
    let { name: t, label: a, checked: i, onSelect: n, children: s } = e;
    return (0, r.jsx)(io.vN, {
        within: !0,
        children: (0, r.jsxs)("label", {
            className: m()(iL.uK, { [iL.KD]: i }),
            children: [
                (0, r.jsx)(v.A, {
                    children: (0, r.jsx)("input", { type: "radio", name: t, checked: i, onChange: n, "aria-label": a }),
                }),
                i ? (0, r.jsx)("div", { className: iL.Gt, "aria-hidden": !0 }) : null,
                (0, r.jsx)("div", { className: iL.Nr, "aria-hidden": !0, children: s }),
            ],
        }),
    });
}
function iD(e) {
    let { cardType: t, checkpointData: a } = e,
        { isSaving: i, saveCardImage: s } = (function (e) {
            let { generatingImage: t, generateImage: a } = (0, im.R)({
                renderComponent: (t) => (0, r.jsx)(iA, { ...t, checkpointData: e }),
                imageOptions: { scale: ig, dpr: 1, placeholders: !1 },
            });
            return {
                isSaving: t,
                saveCardImage: async function () {
                    try {
                        let e = await a();
                        await (0, ix.H)(e, "checkpoint.png");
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
                i || ((0, f.GM)(t), s());
            },
            disabled: i,
        });
    return (0, r.jsxs)(en.f, {
        onPointerDown: c,
        onKeyDown: d,
        onClick: l,
        size: "custom",
        className: iL.XI,
        "aria-label": tb.intl.string(tb.t["R3BPH+"]),
        "aria-disabled": i,
        "aria-busy": i,
        children: [
            (0, r.jsx)(ts.E, {
                variant: "mono-md/bold",
                color: "none",
                className: iL.Pf,
                children: tb.intl.string(tb.t["R3BPH+"]),
            }),
            i
                ? (0, r.jsx)(aW.y, { type: aW.t.SPINNING_CIRCLE_SIMPLE, className: iL.FS, itemClassName: iL.qF })
                : (0, r.jsx)(iu.DownloadIcon, { size: "refresh_sm", color: "currentColor" }),
        ],
    });
}
function iP() {
    let e = (0, g.bG)([u.A], () => u.A.character),
        t = (0, g.bG)([u.A], () => u.A.stats),
        a = p.useId(),
        i = tn(),
        n = p.useMemo(
            () =>
                (null != e && null != t
                    ? [il.Q.CHARACTER_ONLY, il.Q.DEFAULT, il.Q.STATS_ONLY]
                    : null != t
                      ? [il.Q.STATS_ONLY]
                      : []
                ).map((a) => ({ cardType: a, checkpointData: (0, i_.Go)(a, e, t) })),
            [e, t],
        ),
        [s, c] = p.useState(
            () =>
                (
                    n.find((e) => {
                        let { cardType: t } = e;
                        return t === il.Q.DEFAULT;
                    }) ?? n.at(0)
                )?.cardType,
        ),
        d = n.find((e) => {
            let { cardType: t } = e;
            return t === s;
        }),
        l = (0, ip.B3)("checkpoint_share_screen"),
        o = ee(tw);
    return null == d
        ? null
        : (0, r.jsx)(ir, {
              children: (0, r.jsxs)("div", {
                  className: iL.uM,
                  children: [
                      (0, r.jsxs)("div", {
                          className: iL.wx,
                          children: [
                              (0, r.jsxs)(iR, {
                                  ref: i,
                                  className: iL.R_,
                                  accessibilityLabel: tb.intl.string(tf.default.P5zyko),
                                  children: [
                                      (0, r.jsx)(iO, {
                                          icon: ih.ExperimentalCheckpointIcon,
                                          children: tb.intl.string(aj.default.ir6nEQ),
                                      }),
                                      (0, r.jsx)(tl, {
                                          variant: "display-lg",
                                          className: iL.Vy,
                                          children: tb.intl.string(tb.t.RDE0Sc),
                                      }),
                                  ],
                              }),
                              (0, r.jsx)("div", {
                                  className: iL.h_,
                                  children: (0, r.jsx)(iT, { children: tb.intl.string(tf.default.KXDPot) }),
                              }),
                          ],
                      }),
                      (0, r.jsx)("div", {
                          role: "radiogroup",
                          "aria-label": tb.intl.string(tf.default.KXDPot),
                          className: iL.kR,
                          children: n.map((e) => {
                              let { cardType: t, checkpointData: i } = e;
                              return (0, r.jsx)(
                                  ik,
                                  {
                                      name: a,
                                      label: (function (e) {
                                          switch (e) {
                                              case il.Q.CHARACTER_ONLY:
                                                  return tb.intl.string(tf.default.tUU3fe);
                                              case il.Q.DEFAULT:
                                                  return tb.intl.string(tf.default.DZQzJn);
                                              case il.Q.STATS_ONLY:
                                                  return tb.intl.string(tf.default.e2UHGT);
                                          }
                                      })(t),
                                      checked: t === d.cardType,
                                      onSelect: () => {
                                          (o(), c(t));
                                      },
                                      children: (0, r.jsx)(ib.A, { checkpointData: i }),
                                  },
                                  t,
                              );
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          className: iL.o1,
                          children: [
                              (0, r.jsx)(iC, { cardType: d.cardType, checkpointData: d.checkpointData }),
                              l ? (0, r.jsx)(iD, { cardType: d.cardType, checkpointData: d.checkpointData }) : null,
                          ],
                      }),
                  ],
              }),
          });
}
var iU = a(206701),
    iG = a(782134),
    iH = a(998304),
    iF = a(975571),
    iK = a(427262),
    iB = a(438389);
let iz = (0, iH.j5)(Q.Kr);
function iV(e) {
    let { onStart: t } = e,
        a = (0, g.bG)([U.default], () => U.default.getCurrentUser()),
        i = (0, iK.tx)(a),
        n = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        { playSound: s, onPointerDown: c, onKeyDown: d, onClickWithSound: l } = aJ({ source: aH, onClick: t });
    return (
        aX("ArrowRight", function (e) {
            (e.repeat || s(), t());
        }),
        (0, r.jsxs)(ir, {
            children: [
                (0, r.jsxs)("div", {
                    className: iB.Qs,
                    children: [
                        (0, r.jsxs)("div", {
                            className: iB.wx,
                            children: [
                                (0, r.jsxs)("div", {
                                    className: iB.Qq,
                                    children: [
                                        (0, r.jsx)(to, {
                                            variant: "display-lg",
                                            className: iB.DD,
                                            children: tb.intl.string(aj.default["CdU/PF"]),
                                        }),
                                        (0, r.jsx)(tl, {
                                            variant: "heading-xxl/medium",
                                            children: tb.intl.formatToPlainString(tf.default.xhZ23b, { username: i }),
                                        }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    className: iB.CB,
                                    children: (0, r.jsx)(iU.U, {
                                        artboard: "Entry",
                                        className: iB.lW,
                                        fit: "contain",
                                        withReducedMotion: "short-loop",
                                        dataBinding: { iconColor: iz, reducedMotion: n },
                                    }),
                                }),
                            ],
                        }),
                        (0, r.jsxs)(en.f, {
                            onPointerDown: c,
                            onKeyDown: d,
                            onClick: l,
                            size: "custom",
                            className: iB.ni,
                            "aria-label": tb.intl.string(tb.t.I0v0Qv),
                            children: [
                                (0, r.jsx)(iG.PlayIcon, { size: "refresh_sm", color: "currentColor" }),
                                (0, r.jsx)(tl, {
                                    variant: "mono-md/normal",
                                    className: iB.qK,
                                    children: tb.intl.string(tb.t.I0v0Qv),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: iB.qr,
                    children: [
                        (0, r.jsx)(tl, {
                            variant: "body-sm/medium",
                            className: iB.ed,
                            children: tb.intl.format(tf.default.hcNhyq, {
                                learnMoreHook: (e, t) =>
                                    (0, r.jsx)(
                                        tG.Anchor,
                                        {
                                            className: iB.nf,
                                            href: iF.A.getArticleURL(aZ.MVz.CHECKPOINT),
                                            useDefaultUnderlineStyles: !1,
                                            children: e,
                                        },
                                        t,
                                    ),
                            }),
                        }),
                        (0, r.jsx)(tl, {
                            variant: "body-md/medium",
                            className: iB.al,
                            children: tb.intl.format(aj.default.g476ZL, { name: "Exyl" }),
                        }),
                    ],
                }),
            ],
        })
    );
}
var iW = a(565645),
    iq = a(141881);
function iY(e) {
    let { children: t } = e;
    return (0, r.jsx)(th, { className: iq.l, children: t });
}
var iX = a(765671),
    iZ = a(673247),
    iQ = a(406956);
let iJ = (0, iH.j5)(Q.Kr);
function i$(e) {
    let { value: t, alignment: a = "left", className: i } = e,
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
            a = requestAnimationFrame(function i(r) {
                let n = Math.min((r - e) / 500, 1);
                (c(Math.round(t * n)), n < 1 && (a = requestAnimationFrame(i)));
            });
        return () => cancelAnimationFrame(a);
    }, [t, n, d]);
    let u = t.toLocaleString(tb.intl.currentLocale),
        h = o.toLocaleString(tb.intl.currentLocale);
    return (0, r.jsxs)("div", {
        className: m()(iQ.lY, { [iQ.F]: "center" === a }, i),
        children: [
            (0, r.jsx)("div", { className: iQ.VL, children: u }),
            (0, r.jsx)(iZ.j, {
                className: iQ.lW,
                fit: "layout",
                withReducedMotion: "short-loop",
                dataBinding: { DisplayValueString: h, TextColor: iJ },
                onLoad: l,
            }),
            (0, r.jsx)(v.A, { children: u }),
        ],
    });
}
var i0 = a(434911);
let i1 = 256 / 190,
    i2 = (200 * 0.6125) / (138 / 190);
function i3(e) {
    let { value: t, scale: a, fullSizeTextRef: i } = e;
    return (0, r.jsxs)("div", {
        className: i0.ai,
        style: { height: 200 * a },
        children: [
            (0, r.jsx)("span", {
                ref: i,
                className: m()(i0.Qq, i0.xP),
                children: t.toLocaleString(tb.intl.currentLocale),
            }),
            (0, r.jsx)(i$, { value: t }),
        ],
    });
}
function i8(e) {
    let { value: t } = e,
        { ref: a, width: i } = (0, iX.Ay)(),
        { ref: n, width: s } = (0, iX.Ay)(),
        c = null != i && null != s ? Math.min(1, Math.max((i - 8) / (s + i2 * i1), (i - 8 - 112 * i1) / s)) : 1,
        d = Math.min(112, i2 * c),
        l = p.useMemo(
            () => ({ "--custom-checkpoint-globe-width": `${d * i1}px`, "--custom-checkpoint-globe-height": `${d}px` }),
            [d],
        );
    return (0, r.jsxs)("div", {
        ref: a,
        className: i0.dJ,
        style: l,
        children: [
            "number" == typeof t
                ? (0, r.jsx)(i3, { value: t, scale: c, fullSizeTextRef: n })
                : (0, r.jsx)(tl, { variant: "heading-xxl/medium", className: i0.Qq, children: t }),
            (0, r.jsx)(it, { className: i0.gi }),
        ],
    });
}
var i7 = a(445199),
    i9 = a(205524),
    i6 = a(690521),
    i5 = a(152321);
let i4 = [0, 0, 2],
    re = [0, 1, 0],
    rt = [0, 0, 0],
    ra = `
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
    ri = `
precision mediump float;

varying vec2 v_texcoord;
varying highp vec3 v_lighting;

uniform sampler2D u_texture;

void main() {
  highp vec4 texelColor = texture2D(u_texture, v_texcoord);
  gl_FragColor = vec4(texelColor.rgb * v_lighting, texelColor.a);
}
`,
    rr = [
        -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5,
        -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, 0.5, -0.5, 0.5, -0.5, -0.5,
        0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, -0.5,
        -0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, -0.5, -0.5, -0.5, 0.5, -0.5, 0.5,
        -0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, 0.5, -0.5, 0.5, 0.5,
        -0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5,
    ],
    rn = [
        0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0,
        1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0,
    ],
    rs = [
        0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,
        1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,
        -1, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,
        1, 0, 0,
    ];
function rc(e) {
    let t,
        { emoji: a } = e,
        [i, n] = p.useState(null),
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
                r = i?.getContext("webgl");
            if (null == r || null == i || null == s) return;
            t.current = r;
            let n = r.createShader(r.VERTEX_SHADER),
                c = r.createShader(r.FRAGMENT_SHADER);
            if (null == n || null == c) return;
            if (
                (r.shaderSource(n, ra),
                r.shaderSource(c, ri),
                r.compileShader(n),
                !r.getShaderParameter(n, r.COMPILE_STATUS))
            )
                return void console.error("ERROR compiling vertex shader!", r.getShaderInfoLog(n));
            if ((r.compileShader(c), !r.getShaderParameter(c, r.COMPILE_STATUS)))
                return void console.error("ERROR compiling fragment shader!", r.getShaderInfoLog(c));
            let d = r.createProgram();
            if (
                (r.attachShader(d, n), r.attachShader(d, c), r.linkProgram(d), !r.getProgramParameter(d, r.LINK_STATUS))
            )
                return void console.error("ERROR linking program!", r.getProgramInfoLog(d));
            if ((r.validateProgram(d), !r.getProgramParameter(d, r.VALIDATE_STATUS)))
                return void console.error("ERROR validating program!", r.getProgramInfoLog(d));
            let l = r.getAttribLocation(d, "a_position"),
                o = r.getAttribLocation(d, "a_texcoord"),
                u = r.getUniformLocation(d, "u_matrix"),
                h = r.getUniformLocation(d, "u_texture"),
                f = r.getAttribLocation(d, "a_vertexNormal"),
                b = r.getUniformLocation(d, "u_normalMatrix"),
                p = r.createBuffer();
            (r.bindBuffer(r.ARRAY_BUFFER, p),
                r.bufferData(r.ARRAY_BUFFER, new Float32Array(rs), r.STATIC_DRAW),
                r.vertexAttribPointer(f, 3, r.FLOAT, !1, 0, 0),
                r.enableVertexAttribArray(f));
            let m = r.createBuffer();
            (r.bindBuffer(r.ARRAY_BUFFER, m),
                (e = new Float32Array(rr)),
                r.bufferData(r.ARRAY_BUFFER, e, r.STATIC_DRAW));
            let g = r.createBuffer();
            (r.bindBuffer(r.ARRAY_BUFFER, g), r.bufferData(r.ARRAY_BUFFER, new Float32Array(rn), r.STATIC_DRAW));
            let A = i7.DF(60);
            return (
                (a = requestAnimationFrame(function e() {
                    let t, n;
                    if (null == r || null == i) return;
                    ((t = Math.round(i.clientWidth * window.devicePixelRatio)),
                        (n = Math.round(i.clientHeight * window.devicePixelRatio)),
                        t > 0 && n > 0 && (i.width !== t || i.height !== n) && ((i.width = t), (i.height = n)),
                        r.viewport(0, 0, r.canvas.width, r.canvas.height),
                        r.enable(r.CULL_FACE),
                        r.enable(r.DEPTH_TEST));
                    let s = i7.DF(_.current),
                        c = i7.DF(x.current);
                    (r.clear(r.COLOR_BUFFER_BIT | r.DEPTH_BUFFER_BIT),
                        r.useProgram(d),
                        r.enableVertexAttribArray(l),
                        r.bindBuffer(r.ARRAY_BUFFER, m),
                        r.vertexAttribPointer(l, 3, r.FLOAT, !1, 0, 0),
                        r.enableVertexAttribArray(o),
                        r.bindBuffer(r.ARRAY_BUFFER, g),
                        r.vertexAttribPointer(o, 2, r.FLOAT, !1, 0, 0));
                    let f = i.clientWidth / i.clientHeight,
                        p = i9.fN(i9.vt(), A, f, 1, 2e3),
                        v = i9.t5(i9.vt(), i4, rt, re),
                        w = i9.lw(i9.vt(), p, v),
                        I = i9.vt();
                    (i9.eL(I, I, s), i9.Z8(I, I, c));
                    let E = i9.lw(i9.vt(), w, I),
                        j = i9.vt();
                    (i9.B8(j, I),
                        i9.mg(j, j),
                        r.uniformMatrix4fv(b, !1, j),
                        r.uniformMatrix4fv(u, !1, E),
                        r.uniform1i(h, 0),
                        r.drawArrays(r.TRIANGLES, 0, 36),
                        (a = requestAnimationFrame(e)));
                })),
                () => cancelAnimationFrame(a)
            );
        }, [_, x, i, s]));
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
            ((d.current.crossOrigin = "anonymous"), (d.current.src = (0, i6.Ez)(a, 512)), (d.current.onload = N));
    }, [a, N, d, s]),
        p.useEffect(
            () => (
                !(function e(t) {
                    let a = 0.001 * t,
                        i = Math.min(a - b.current, 0.1);
                    if (((x.current += -E.current * i), (_.current += -I.current * i), !j.current)) {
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
        M = p.useCallback(() => {
            j.current = !1;
        }, []);
    return (
        p.useEffect(
            () => (
                window.addEventListener("mouseup", M),
                window.addEventListener("mousemove", R),
                () => {
                    (window.removeEventListener("mouseup", M), window.removeEventListener("mousemove", R));
                }
            ),
            [R, M],
        ),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)("canvas", {
                    className: m()(i5.Ji, { [i5.q4]: !u }),
                    ref: n,
                    height: 512,
                    width: 512,
                    onMouseDown: T,
                }),
                (0, r.jsx)("canvas", { className: i5.R, ref: c, height: 512, width: 512 }),
            ],
        })
    );
}
var rd = a(826820);
let rl = [];
function ro(e) {
    let { emojiStats: t } = e,
        a = Math.round(t?.numEmojisSent ?? 0),
        i = (0, Z.bD)(t?.numEmojisSentPercentile);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: rd.dJ,
                children: [
                    (0, r.jsx)(iy, {
                        icon: tr.EmojiSlightlySmilingFaceIcon,
                        children: tb.intl.string(tf.default.ZTDCIv),
                    }),
                    (0, r.jsx)(i$, { value: a }),
                ],
            }),
            (0, r.jsx)(iT, {
                children:
                    null != i
                        ? tb.intl.format(tf.default.o7vDrk, {
                              percent: i,
                              percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.NFptic, { numEmojis: a }),
            }),
        ],
    });
}
function ru(e) {
    let { numEmojisSent: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: rd.dJ,
                children: [
                    (0, r.jsx)(iy, {
                        icon: tr.EmojiSlightlySmilingFaceIcon,
                        children: tb.intl.string(tf.default.ZTDCIv),
                    }),
                    (0, r.jsx)(i8, { value: t }),
                ],
            }),
            (0, r.jsx)(iT, { children: tb.intl.format(tf.default["660/Rr"], { numEmojis: (0, Z.wj)(t) }) }),
        ],
    });
}
function rh() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.emojis),
        t = (0, g.bG)([u.A], () => (0, Z.y7)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.emojis),
        i = !t && null != a,
        n = (i ? a.emojis : e?.emojis) ?? rl,
        [s, c] = p.useState(0),
        d = n[s],
        l = ee(tw);
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: rd.kL,
            children: [
                (0, r.jsx)("div", { className: rd.KY, children: null != d && (0, r.jsx)(rc, { emoji: d }) }),
                (0, r.jsxs)("div", {
                    className: rd.C,
                    children: [
                        i ? (0, r.jsx)(ru, { numEmojisSent: a.numEmojisSent }) : (0, r.jsx)(ro, { emojiStats: e }),
                        (0, r.jsx)("div", {
                            className: rd.gm,
                            children: n.map((e, t) =>
                                (0, r.jsx)(
                                    rf,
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
function rf(e) {
    let { emoji: t, rank: a, isActive: i, onClick: n } = e,
        s = !(0, g.bG)([B.Ay], () => B.Ay.useReducedMotion) && !0 === t.animated;
    return (0, r.jsxs)(en.l, {
        size: "custom",
        className: rd._X,
        onClick: n,
        "aria-label": tb.intl.formatToPlainString(tf.default["S5+pRg"], { emojiName: t.name, rank: a }),
        "aria-pressed": i,
        children: [
            (0, r.jsx)(iW.A, { className: rd.Zg, emojiId: t.id, emojiName: t.name, animated: s }),
            (0, r.jsx)(tl, { variant: "mono-md/bold", className: rd.Tm, children: a }),
        ],
    });
}
var rb = a(360450),
    rp = a(214947),
    r_ = a(939249),
    rm = a(597770),
    rx = a(559647),
    rg = a(95369),
    rA = a(570287),
    rv = a(486020);
let rw = { 0: 1100, 1: 1e3 };
var rI = a(801305);
let rE = [],
    rj = (0, iH.j5)(Q.Kr),
    rS = { r: 0, g: 0, b: 0, a: 1 },
    rC = {
        "Avatar01/Stroke": rS,
        "Avatar01/Fill": rj,
        "Avatar02/Stroke": rS,
        "Avatar02/Fill": rj,
        "Avatar03/Stroke": rS,
        "Avatar03/Fill": rj,
        "Avatar04/Stroke": rS,
        "Avatar04/Fill": rj,
        "Avatar05/Stroke": rS,
        "Avatar05/Fill": rj,
        ConnectorColor: rj,
    };
function rN(e) {
    return null != e ? rv.Ay.getUserAvatarURL(e, !1, 160, "png") : void 0;
}
function rT(e) {
    let t,
        { route: a, onNextStep: i, onPreviousStep: n } = e,
        s = (0, g.bG)([u.A], () => u.A.stats?.users ?? rE),
        c = (0, g.bG)([u.A], () => u.A.stats?.sidekick),
        d = (0, g.bG)([U.default], () => U.default.getCurrentUser()),
        l = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
        o = p.useRef(null),
        h = p.useRef(void 0),
        { animationState: f, isTransitioning: b } = (function (e, t) {
            var a;
            let [i, r] = p.useState({ route: e, hasShownSquad: e === C.gr.SQUAD, transition: null });
            i.route !== e &&
                r({
                    route: e,
                    hasShownSquad: i.hasShownSquad || e === C.gr.SQUAD,
                    transition:
                        ((a = i.route),
                        t
                            ? null
                            : a === C.gr.SQUAD && e === C.gr.SIDEKICK
                              ? 0
                              : a === C.gr.SIDEKICK && e === C.gr.SQUAD
                                ? 1
                                : null),
                });
            let { transition: n } = i;
            p.useEffect(() => {
                if (null == n) return;
                let e = setTimeout(() => r((e) => ({ ...e, transition: null })), rw[n]);
                return () => clearTimeout(e);
            }, [n]);
            let s = e === C.gr.SIDEKICK || e === C.gr.SIDEKICK_LEAVE;
            return {
                animationState: (function (e) {
                    let { route: t, hasShownSquad: a, transition: i, isReducedMotion: r } = e;
                    switch (t) {
                        case C.gr.SQUAD_TRANSITION:
                            return 5 * !!a;
                        case C.gr.SQUAD:
                            return 1;
                        case C.gr.SIDEKICK:
                            return 0 === i ? 2 : 3;
                        case C.gr.SIDEKICK_LEAVE:
                            return r ? 3 : 4;
                        default:
                            return 0;
                    }
                })({ route: e, hasShownSquad: i.hasShownSquad, transition: n, isReducedMotion: t }),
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
            if (l) return void i();
            let e = setTimeout(i, 1e3);
            return () => clearTimeout(e);
        }, [i, n, l, a]));
    let [_, x] = s,
        A = (0, iK.tx)(_) ?? "",
        w = (0, iK.tx)(x) ?? "",
        I = A.toLocaleUpperCase(),
        E = w.toLocaleUpperCase(),
        j = (0, iK.tx)(c?.user) ?? "",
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
    return (0, r.jsxs)(ir, {
        children: [
            (0, r.jsx)(rb.m, {
                ref: o,
                className: rI.lW,
                fit: "contain",
                autoplay: !1,
                onLoad: R,
                withReducedMotion: "play",
                dataBinding: {
                    ...rC,
                    AnimationState: f,
                    "Avatar01/img": rN(c?.user),
                    "Avatar02/img": rN(x),
                    "Avatar03/img": rN(_),
                    "Avatar04/img": rN(c?.user),
                    "Avatar05/img": rN(d),
                    "Avatar01/Username": j.toLocaleUpperCase(),
                    "Avatar02/Username": E,
                    "Avatar03/Username": I,
                    "Avatar04/Username": j.toLocaleUpperCase(),
                    twoFriends: N,
                    reducedMotion: l,
                },
            }),
            (0, r.jsx)(ed, {
                visible: a === C.gr.SQUAD_TRANSITION,
                enter: z.aw,
                exit: z.VI,
                mountAfterDelay: !0,
                className: m()(rI.Qs, rI.kY),
                children: (0, r.jsx)(rR, {}),
            }),
            (0, r.jsxs)(ed, {
                visible: a === C.gr.SQUAD && !b,
                enter: z.aw,
                exit: z.VI,
                mountAfterDelay: !0,
                className: rI.Qs,
                children: [
                    (0, r.jsx)(rM, {
                        title: tb.intl.string(aj.default.OzY5Ns),
                        accessibilityLabel: tb.intl.string(tf.default.OSo1fB),
                        description: tb.intl.string(tf.default.EqdLDd),
                    }),
                    (0, r.jsx)(v.A, {
                        tag: "ul",
                        children: S.map((e, t) => (0, r.jsx)("li", { children: e.name }, t)),
                    }),
                ],
            }),
            null != c &&
                (0, r.jsxs)(ed, {
                    visible: T && !b,
                    enter: z.Mj,
                    exit: z.VI,
                    mountAfterDelay: !0,
                    className: m()(rI.Qs, rI.yG),
                    children: [
                        (0, r.jsxs)("div", {
                            className: rI.Cv,
                            children: [
                                (0, r.jsx)(rM, {
                                    title: tb.intl.string(aj.default["+uwOHt"]),
                                    accessibilityLabel: tb.intl.string(tf.default.X4EiRH),
                                    description: tb.intl.string(tf.default["/ctmGw"]),
                                }),
                                (0, r.jsx)(v.A, { children: j }),
                                (0, r.jsx)(rO, { sidekick: c }),
                            ],
                        }),
                        (0, r.jsx)(ry, { user: c.user, username: j }),
                    ],
                }),
        ],
    });
}
function rR() {
    let e = tn();
    return (0, r.jsx)("div", {
        ref: e,
        className: m()(rI.Qs, rI.kY),
        children: (0, r.jsx)(iT, { children: tb.intl.string(tf.default["6RSp5q"]) }),
    });
}
function rM(e) {
    let { title: t, accessibilityLabel: a, description: i } = e,
        n = tn();
    return (0, r.jsxs)("div", {
        className: rI.wx,
        children: [
            (0, r.jsxs)(iR, {
                ref: n,
                className: rI.R_,
                accessibilityLabel: a,
                children: [
                    (0, r.jsx)(iO, { icon: rp.FriendsIcon, children: tb.intl.string(aj.default.ZQakPR) }),
                    (0, r.jsx)(tl, { variant: "display-lg", className: rI.Vy, children: t }),
                ],
            }),
            (0, r.jsx)(iT, { children: i }),
        ],
    });
}
function rO(e) {
    let { sidekick: t } = e,
        a = Math.round(t.numMessagesSent),
        i = Math.round(t.numVoiceMinutes);
    return (0, r.jsxs)("div", {
        className: rI.M1,
        children: [
            (0, r.jsxs)("div", {
                className: rI.dJ,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)(aE.ChatIcon, { size: "md", color: "currentColor" }),
                    (0, r.jsx)(tl, {
                        variant: "heading-xxl/medium",
                        className: rI.wk,
                        children: a.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: rI.dJ,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)(aT.MicrophoneIcon, { size: "md", color: "currentColor" }),
                    (0, r.jsx)(tl, {
                        variant: "heading-xxl/medium",
                        className: rI.wk,
                        children: i.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, r.jsx)(v.A, {
                children: tb.intl.formatToPlainString(tf.default.NafXAs, { numMessages: a, numMinutes: i }),
            }),
        ],
    });
}
function ry(e) {
    let { user: t, username: a } = e,
        [i, s] = p.useState(""),
        [c, d] = p.useState(!1),
        [l, u] = p.useState(!1),
        h = (0, rA.A)(t.id),
        b = i.trim(),
        _ = b.length > 0 && b.length <= 250 && !c && !l,
        x = c ? tb.intl.string(tb.t.fjcCk5) : tb.intl.formatToPlainString(tb.t["0ZQw/X"], { name: a });
    return h
        ? (0, r.jsxs)("div", {
              className: rI.OG,
              children: [
                  (0, r.jsx)("textarea", {
                      className: rI.yB,
                      value: i,
                      onChange: (e) => s(e.target.value),
                      maxLength: 250,
                      disabled: c || l,
                      placeholder: x,
                      "aria-label": x,
                  }),
                  (0, r.jsxs)("div", {
                      className: rI.n,
                      children: [
                          (0, r.jsx)(r_.D, {
                              className: rI.KD,
                              onClick: function () {
                                  ((0, f.TH)(t.id),
                                      (0, rg.A)({
                                          giftRecipient: t,
                                          analyticsLocations: [tH.A.CHECKPOINT, tH.A.CHECKPOINT_SIDEKICK],
                                      }));
                              },
                              "aria-label": tb.intl.string(tb.t.Ve9Ge6),
                              children: (0, r.jsx)(rm.GiftIcon, { size: "refresh_sm", color: "currentColor" }),
                          }),
                          (0, r.jsx)(r_.D, {
                              className: m()(rI.KD, { [rI.r9]: !_ }),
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
                              children: (0, r.jsx)(rx.SendMessageIcon, { size: "refresh_sm", color: "currentColor" }),
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var rL = a(9767);
function rk(e) {
    let { games: t } = e,
        a = Math.round(t?.totalDaysPlayed ?? 0),
        i = (0, Z.bD)(t?.totalDaysPlayedPercentile);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: rL.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aA.CalendarIcon, children: tb.intl.string(tf.default["4N5p4D"]) }),
                    (0, r.jsx)(i$, { value: a }),
                ],
            }),
            (0, r.jsx)(iT, {
                children:
                    null != i
                        ? tb.intl.format(tf.default["4FXB/m"], {
                              percent: i,
                              percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.iCKjh6, { numDays: a }),
            }),
        ],
    });
}
function rD(e) {
    let { numUsersPlayedEveryDay: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: rL.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aA.CalendarIcon, children: tb.intl.string(tf.default["dx4+NI"]) }),
                    (0, r.jsx)(i8, { value: t }),
                ],
            }),
            (0, r.jsx)(iT, { children: tb.intl.string(tf.default["7nfXWu"]) }),
        ],
    });
}
function rP() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games),
        t = (0, g.bG)([u.A], () => (0, Z.uO)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.games?.numUsersPlayedEveryDay),
        i = !t && null != a;
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: rL.kL,
            children: [
                (0, r.jsx)(e5, {
                    animatedSrc:
                        "https://cdn.discordapp.com/assets/content/e3289e9a0a7faf4db23c3fefa390126fc64a09120fdb701f9dea833dddf671ef.png",
                    staticSrc:
                        "https://cdn.discordapp.com/assets/content/312abde9b19fcf85150d507de3f33096992506459b895ab3ea8d92c8f1e04a28.png",
                    className: rL.HW,
                }),
                (0, r.jsx)("div", {
                    className: rL.C,
                    children: i ? (0, r.jsx)(rD, { numUsersPlayedEveryDay: a }) : (0, r.jsx)(rk, { games: e }),
                }),
            ],
        }),
    });
}
var rU = a(95362),
    rG = a(828062);
function rH(e) {
    let { children: t } = e;
    return (0, r.jsx)(tl, { variant: "display-lg", className: rG.V, children: t });
}
function rF(e) {
    let { children: t } = e;
    return (0, r.jsx)(to, { variant: "display-lg", className: rG.V, children: t });
}
var rK = a(109112),
    rB = a(311043),
    rz = a(883053);
function rV(e) {
    let { rank: t, className: a } = e;
    return (0, r.jsxs)(th, { className: m()(rz.T, a), children: ["#", t] });
}
var rW = a(770178),
    rq = a(102189);
let rY = { fireOnMount: !0, fireOnDepsChange: !0 };
function rX(e) {
    let { text: t, textRef: a, children: i } = e,
        n = (function (e, t) {
            let [a, i] = p.useState(!1),
                r = p.useCallback((e) => {
                    let { target: t } = e;
                    i(t.scrollWidth > t.clientWidth);
                }, []);
            return ((0, rW.g)(e, r, [t], rY), a);
        })(a, t);
    return (0, r.jsx)(aK.m, {
        text: t,
        position: "bottom",
        anchorRef: a,
        shouldShow: n,
        ariaHidden: !0,
        children: i({ tabIndex: n ? 0 : void 0, className: rq.Y }),
    });
}
var rZ = a(331144);
let rQ = {
        viewBox: `0 0 ${ac.width} ${ac.height}`,
        outline:
            "M-2 -2L183.811 -2L194 9.029L194 253L8.24 253L-2 242.84ZM0 242.007L9.064 251L192 251L192 9.811L182.936 0L0 0ZM-2 -2L182 -2L182 242L-2 242ZM0 240L180 240L180 0L0 0Z",
        corner: "M179.582 239.13L192.002 251.508",
    },
    rJ = {
        viewBox: `0 0 ${ad.width} ${ad.height}`,
        outline:
            "M-2 -2L221.452 -2L233.503 11.103L233.503 306.01L10.103 306.01L-2 293.947ZM0 293.117L10.929 304.01L231.503 304.01L231.503 11.883L220.574 0L0 0ZM-2 -2L222 -2L222 295L-2 295ZM0 293L220 293L220 0L0 0Z",
        corner: "M219.582 291.133L232.002 303.511",
        stripes:
            "M10.93 291.133l13.91 13.863M20.863 291.133l13.91 13.863M30.801 291.133l13.91 13.863M40.738 291.133l13.91 13.863M50.672 291.133l13.91 13.863M60.609 291.133l13.91 13.863M70.543 291.133l13.91 13.863M80.481 291.133l13.91 13.863M90.414 291.133l13.91 13.863M100.352 291.133l13.91 13.863M110.285 291.133l13.91 13.863M120.223 291.133l13.91 13.863M130.16 291.133l13.91 13.863M140.094 291.133l13.91 13.863M150.031 291.133l13.91 13.863M159.965 291.133l13.91 13.863M169.902 291.133l13.91 13.863M179.836 291.133l13.91 13.863M189.773 291.133l13.91 13.863M199.707 291.133l13.91 13.863M209.645 291.133l13.91 13.863M219.582 13.867l12.42 12.378M219.582 23.766l12.42 12.378M219.582 33.672l12.42 12.378M219.582 43.57l12.42 12.378M219.582 53.477l12.42 12.378M219.582 63.375l12.42 12.378M219.582 73.281l12.42 12.378M219.582 83.18l12.42 12.378M219.582 93.086l12.42 12.378M219.582 102.984l12.42 12.378M219.582 112.891l12.42 12.378M219.582 122.789l12.42 12.378M219.582 132.695l12.42 12.378M219.582 142.594l12.42 12.378M219.582 152.5l12.42 12.378M219.582 162.406l12.42 12.378M219.582 172.305l12.42 12.378M219.582 182.211l12.42 12.378M219.582 192.109l12.42 12.378M219.582 202.016l12.42 12.378M219.582 211.914l12.42 12.378M219.582 221.82l12.42 12.378M219.582 231.719l12.42 12.378M219.582 241.625l12.42 12.378M219.582 251.523l12.42 12.378M219.582 261.43l12.42 12.378M219.582 271.328l12.42 12.378M219.582 281.234l12.42 12.378",
    };
function r$(e) {
    let { paths: t, className: a, children: i } = e;
    return (0, r.jsxs)("div", {
        className: m()(rZ.aP, a),
        children: [
            (0, r.jsxs)("svg", {
                className: rZ.qd,
                viewBox: t.viewBox,
                preserveAspectRatio: "none",
                "aria-hidden": !0,
                children: [
                    null != t.stripes && (0, r.jsx)("path", { d: t.stripes, className: rZ.RY }),
                    (0, r.jsx)("path", { d: t.corner, className: rZ.WO }),
                ],
            }),
            i,
            (0, r.jsx)("svg", {
                className: rZ.qd,
                viewBox: t.viewBox,
                preserveAspectRatio: "none",
                "aria-hidden": !0,
                children: (0, r.jsx)("path", { d: t.outline, className: rZ.rj }),
            }),
        ],
    });
}
function r0(e) {
    return (0, r.jsx)(r$, { ...e, paths: rQ });
}
function r1(e) {
    return (0, r.jsx)(r$, { ...e, paths: rJ });
}
var r2 = a(497357);
function r3(e) {
    let {
            game: { id: t, name: a, coverImageHash: i },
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
            [rB.A],
            () =>
                rB.A.getGame(t)?.getCoverURL(300) ??
                rv.Ay.getApplicationIconURL({ id: t, icon: i, size: 300, keepAspectRatio: !0, fallbackAvatar: !1 }),
        );
    return (0, r.jsxs)("div", {
        ...f,
        role: "listitem",
        className: m()(r2.LO, o),
        style: d,
        children: [
            (0, r.jsx)("div", {
                className: r2.Tn,
                "aria-hidden": null != l,
                children: (0, r.jsxs)(c, {
                    className: r2.LG,
                    children: [
                        null != b
                            ? (0, r.jsx)("img", { src: b, alt: "", className: r2.Qw })
                            : (0, r.jsx)("div", {
                                  className: m()(r2.Qw, r2.uj),
                                  children: (0, r.jsx)(rK.UnknownGameIcon, { size: "lg" }),
                              }),
                        null != n && (0, r.jsx)(rV, { rank: n, className: r2.Tm }),
                    ],
                }),
            }),
            (0, r.jsxs)("div", {
                className: r2.zH,
                "aria-hidden": null != l,
                children: [
                    (0, r.jsx)(tl, {
                        ref: u,
                        variant: "heading-xl/medium",
                        className: r2.UU,
                        lineClamp: h,
                        children: a,
                    }),
                    (0, r.jsx)(tl, { variant: "mono-md/bold", className: r2.Pf, children: s }),
                ],
            }),
            null != l && (0, r.jsx)(v.A, { children: l }),
        ],
    });
}
function r8(e) {
    let t = p.useRef(null);
    return (0, r.jsx)(rX, {
        text: e.game.name,
        textRef: t,
        children: (a) => {
            let { tabIndex: i, className: n } = a;
            return (0, r.jsx)(r3, { ...e, className: m()(e.className, n), tabIndex: i, textRef: t, lineClamp: 1 });
        },
    });
}
function r7(e, t, a) {
    return tb.intl.formatToPlainString(tf.default.mqdLhl, { gameName: e.name, rank: t, numSessions: a });
}
function r9(e) {
    let { numSessions: t, ...a } = e,
        i = Math.round(t);
    return (0, r.jsx)(r8, { ...a, label: i, frame: r0, style: ao, accessibilityLabel: r7(a.game, a.rank, i) });
}
function r6(e) {
    let { numSessions: t, ...a } = e,
        i = Math.round(t);
    return (0, r.jsx)(r8, { ...a, rank: 1, label: i, frame: r1, style: au, accessibilityLabel: r7(a.game, 1, i) });
}
function r5(e) {
    return (0, r.jsx)(r3, { ...e, frame: r0, style: ao, className: r2.Ku });
}
var r4 = a(842807);
let ne = [];
function nt(e) {
    let { gameStats: t } = e,
        a = Math.round(t?.totalGamesPlayed ?? 0),
        i = (0, Z.bD)(t?.totalGamesPlayedPercentile),
        n = t?.games ?? ne;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: r4.wx,
                children: [
                    (0, r.jsxs)("div", {
                        className: r4.dJ,
                        children: [
                            (0, r.jsx)(iy, {
                                icon: aw.GameControllerIcon,
                                children: tb.intl.string(tf.default.HM2fjf),
                            }),
                            (0, r.jsx)(i$, { value: a, className: r4.ai }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        className: r4.h_,
                        children: (0, r.jsx)(iT, {
                            children:
                                null != i
                                    ? tb.intl.format(tf.default["hc0/yJ"], {
                                          percent: i,
                                          percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                                      })
                                    : tb.intl.format(tf.default.aJMJ6b, { numGames: a }),
                        }),
                    }),
                ],
            }),
            (0, r.jsx)(rU.Ip, {
                orientation: "horizontal",
                scrollbarGutter: !1,
                fade: !0,
                className: r4.ag,
                role: "list",
                children: n.map((e, t) => {
                    let { game: a, numSessions: i } = e;
                    return 0 === t
                        ? (0, r.jsx)(r6, { game: a, numSessions: i }, a.id)
                        : (0, r.jsx)(r9, { game: a, rank: t + 1, numSessions: i }, a.id);
                }),
            }),
        ],
    });
}
function na(e) {
    let { gameStats: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: m()(r4.wx, r4.l7),
                children: [
                    (0, r.jsxs)("div", {
                        className: r4.dJ,
                        children: [
                            (0, r.jsx)(it, { className: r4.gi }),
                            (0, r.jsx)(rF, { children: tb.intl.string(tf.default.qbCgI7) }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        className: r4.h_,
                        children: (0, r.jsx)(iT, { children: tb.intl.string(tf.default["0oDeiM"]) }),
                    }),
                ],
            }),
            (0, r.jsx)("div", {
                className: m()(r4.ag, r4.Zs),
                role: "list",
                children: Q.Jb.map((e) => {
                    let { list: a, label: i } = e,
                        n = t[a][0];
                    return null != n ? (0, r.jsx)(r5, { game: n, label: tb.intl.string(i) }, a) : null;
                }),
            }),
        ],
    });
}
function ni() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.games),
        t = (0, g.bG)([u.A], () => (0, Z.IH)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.games),
        i = !t && null != a;
    return (0, r.jsx)(ir, {
        children: (0, r.jsx)("div", {
            className: m()(r4.kL, { [r4.TF]: i }),
            children: i ? (0, r.jsx)(na, { gameStats: a }) : (0, r.jsx)(nt, { gameStats: e }),
        }),
    });
}
var nr = a(167662);
function nn(e) {
    let { messages: t } = e,
        a = Math.round(t?.numMessagesSent ?? 0),
        i = (0, Z.bD)(t?.numMessagesSentPercentile);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nr.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aE.ChatIcon, children: tb.intl.string(aj.default.wWKySP) }),
                    (0, r.jsx)(i$, { value: a }),
                ],
            }),
            (0, r.jsx)(iT, {
                children:
                    null != i
                        ? tb.intl.format(tf.default.TOMBAW, {
                              percent: i,
                              percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.cYCqz8, { numMessages: a }),
            }),
        ],
    });
}
function ns(e) {
    let { numWordsSent: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nr.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aE.ChatIcon, children: tb.intl.string(tf.default["2BuyVC"]) }),
                    (0, r.jsx)(i8, { value: t }),
                ],
            }),
            (0, r.jsx)(iT, {
                children: tb.intl.format(tf.default.bAxEs2, {
                    numWords: (0, Z.wj)(t),
                    numCopies: (0, Z.wj)((0, Z.yQ)(t)),
                }),
            }),
        ],
    });
}
function nc() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.messages),
        t = (0, g.bG)([u.A], () => (0, Z.nb)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.messages?.numWordsSent),
        i = !t && null != a;
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: nr.kL,
            children: [
                (0, r.jsx)(e5, {
                    animatedSrc:
                        "https://cdn.discordapp.com/assets/content/d2d8036bb6a32967893421f9956b9e8ed30abde474f68c1a34e824205549c5a1.png",
                    staticSrc:
                        "https://cdn.discordapp.com/assets/content/1dfd8684180df4216b23f0a61617250be8fcc12bc1970ac259892f34fbdb836d.png",
                    className: nr.HW,
                }),
                (0, r.jsx)("div", {
                    className: nr.C,
                    children: i ? (0, r.jsx)(ns, { numWordsSent: a }) : (0, r.jsx)(nn, { messages: e }),
                }),
            ],
        }),
    });
}
var nd = a(682163),
    nl = a(224865);
let no = nd.iu[nd.Ay.Sizes.XLARGE];
function nu(e) {
    let { guild: t, size: a } = e;
    return null == t.icon && a < 48
        ? (0, r.jsx)("div", {
              className: m()(nl.K, nl.J),
              style: { width: a, height: a },
              "aria-hidden": !0,
              children: (0, r.jsx)(ts.E, { variant: "body-md/medium", children: (0, Z.oW)(t.name) }),
          })
        : (0, r.jsx)(nd.Ay, {
              guild: t,
              size: nd.Ay.Sizes.XLARGE,
              iconSize: a,
              textScale: a / no,
              className: nl.K,
              style: { width: a, height: a, borderRadius: 0 },
              "aria-hidden": !0,
          });
}
var nh = a(140645);
function nf(e) {
    let { numVoiceMinutes: t, numMessagesSent: a } = e,
        i = Math.round(t),
        n = Math.round(a);
    return (0, r.jsxs)("div", {
        className: nh.M1,
        children: [
            (0, r.jsxs)("div", {
                className: nh.dJ,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)(aT.MicrophoneIcon, { size: "md", color: "currentColor" }),
                    (0, r.jsx)(tl, {
                        variant: "mono-md/bold",
                        className: nh.Qq,
                        children: i.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: nh.dJ,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)(aE.ChatIcon, { size: "md", color: "currentColor" }),
                    (0, r.jsx)(tl, {
                        variant: "mono-md/bold",
                        className: nh.Qq,
                        children: n.toLocaleString(tb.intl.currentLocale),
                    }),
                ],
            }),
            (0, r.jsx)(v.A, {
                children: tb.intl.formatToPlainString(tf.default["OQjeY/"], { numMinutes: i, numMessages: n }),
            }),
        ],
    });
}
var nb = a(972106);
let np = [];
function n_(e) {
    let { guild: t, rank: a, iconSize: i = 100, children: n } = e,
        s = p.useRef(null);
    return (0, r.jsx)(rX, {
        text: t.name,
        textRef: s,
        children: (e) => {
            let { tabIndex: c, className: d } = e;
            return (0, r.jsxs)("li", {
                className: m()(nb.w_, d),
                tabIndex: c,
                children: [
                    (0, r.jsxs)("div", {
                        className: nb.jj,
                        children: [
                            (0, r.jsx)(rV, { rank: a }),
                            (0, r.jsxs)("div", {
                                className: nb.gI,
                                children: [
                                    (0, r.jsx)(tl, {
                                        ref: s,
                                        variant: "heading-xxl/medium",
                                        className: nb.J5,
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                    n,
                                ],
                            }),
                        ],
                    }),
                    (0, r.jsx)(nu, { guild: t, size: i }),
                ],
            });
        },
    });
}
function nm(e) {
    let { guild: t, numVoiceMinutes: a, numMessagesSent: i } = e;
    return (0, r.jsx)(n_, {
        guild: t,
        rank: 1,
        iconSize: 140,
        children: (0, r.jsx)(nf, { numVoiceMinutes: a, numMessagesSent: i }),
    });
}
function nx(e) {
    let { guilds: t } = e,
        a = tn();
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nb.wx,
                children: [
                    (0, r.jsxs)(iR, {
                        ref: a,
                        className: nb.R_,
                        accessibilityLabel: tb.intl.string(tf.default.FroqRf),
                        children: [
                            (0, r.jsx)(iO, { icon: aC.ServerIcon, children: tb.intl.string(tf.default.Mb5E6r) }),
                            (0, r.jsx)(rH, { children: tb.intl.string(aj.default.F0fkrh) }),
                        ],
                    }),
                    (0, r.jsx)(iT, { children: tb.intl.string(tf.default.IN1DaS) }),
                ],
            }),
            (0, r.jsx)("ul", {
                className: nb.Pl,
                children: t.map((e, t) => {
                    let { guild: a, numMessagesSent: i, numVoiceMinutes: n } = e;
                    return 0 === t
                        ? (0, r.jsx)(nm, { guild: a, numMessagesSent: i ?? 0, numVoiceMinutes: n ?? 0 }, a.id)
                        : (0, r.jsx)(n_, { guild: a, rank: t + 1 }, a.id);
                }),
            }),
        ],
    });
}
function ng(e) {
    let { guilds: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nb.wx,
                children: [
                    (0, r.jsxs)("div", {
                        className: nb.R_,
                        children: [
                            (0, r.jsx)(it, { className: nb.gi }),
                            (0, r.jsx)(rF, { children: tb.intl.string(aj.default.F0fkrh) }),
                        ],
                    }),
                    (0, r.jsx)(iT, { children: tb.intl.string(tf.default.bhnqop) }),
                ],
            }),
            (0, r.jsx)("ul", {
                className: nb.Pl,
                children: t.map((e, t) => (0, r.jsx)(n_, { guild: e, rank: t + 1 }, e.id)),
            }),
        ],
    });
}
function nA() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds ?? np),
        t = (0, g.bG)([u.A], () => u.A.globalStats?.guilds?.guildsByMembers),
        a = 0 === e.length && null != t;
    return (0, r.jsx)(ir, {
        children: (0, r.jsx)("div", {
            className: nb.kL,
            children: a ? (0, r.jsx)(ng, { guilds: t }) : (0, r.jsx)(nx, { guilds: e }),
        }),
    });
}
var nv = a(155094);
function nw(e) {
    let { icon: t, title: a, description: i } = e;
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: nv.Q,
            children: [(0, r.jsx)(iy, { icon: t, children: a }), (0, r.jsx)(iT, { children: i })],
        }),
    });
}
var nI = a(7584),
    nE = a(772210),
    nj = a(33293),
    nS = a(498137),
    nC = a(192339),
    nN = a(834109),
    nT = a(48763);
function nR(e) {
    let { character: t } = e,
        a = (0, nE.A)(t, 448),
        i = (0, E.o)(t);
    return (0, r.jsxs)(nS.A, {
        cardColorPalette: i,
        size: nT.W.LG,
        isLoading: "loading" === a.status,
        children: [
            (0, r.jsx)(nC.A, {}),
            (0, r.jsx)(nN.A, { variant: "full" }),
            (0, r.jsx)(nj.A, { character: t, images: a }),
        ],
    });
}
var nM = a(58410);
function nO() {
    let e = (0, g.bG)([u.A], () => u.A.stats),
        t = (0, g.bG)([u.A], () => u.A.character);
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: nM.z,
            children: [
                null != t ? (0, r.jsx)(nR, { character: t }) : null,
                (0, r.jsx)("div", {
                    className: m()(nM.zH, null === e && nM.gz),
                    children:
                        null === e
                            ? (0, r.jsxs)(r.Fragment, {
                                  children: [(0, r.jsx)(ny, {}), (0, r.jsx)(nL, { character: t })],
                              })
                            : (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(ny, {}), (0, r.jsx)(nk, { stats: e })] }),
                }),
            ],
        }),
    });
}
function ny() {
    let e = tn();
    return (0, r.jsxs)(iR, {
        ref: e,
        className: nM.R_,
        accessibilityLabel: tb.intl.string(tf.default.ASrTAc),
        children: [
            (0, r.jsx)(iO, { icon: ih.ExperimentalCheckpointIcon, children: tb.intl.string(aj.default.ir6nEQ) }),
            (0, r.jsx)(tl, { variant: "display-lg", className: nM.Vy, children: tb.intl.string(aj.default.y4M1na) }),
        ],
    });
}
function nL(e) {
    let { character: t } = e,
        a = (0, i_.Go)(il.Q.CHARACTER_ONLY, t, null);
    return (0, r.jsxs)("div", {
        className: nM.RU,
        children: [
            (0, r.jsx)(iT, { children: tb.intl.string(tf.default["GL+yOs"]) }),
            null != t ? (0, r.jsx)(iC, { cardType: il.Q.CHARACTER_ONLY, checkpointData: a }) : null,
        ],
    });
}
function nk(e) {
    let { stats: t } = e,
        a = t.guilds?.guilds[0],
        i = t.emojis?.emojis[0],
        n = t.games?.games[0]?.game,
        s =
            null != n
                ? rv.Ay.getApplicationIconURL({ id: n.id, icon: n.iconHash, size: 40, fallbackAvatar: !1 })
                : void 0;
    return (0, r.jsxs)("div", {
        className: nM.M1,
        children: [
            (0, r.jsx)(nD, { label: tb.intl.string(tf.default.MSrV9z), value: t.voice?.totalVoiceMinutes }),
            (0, r.jsx)(nD, { label: tb.intl.string(tf.default.hhh11L), value: t.messages?.numMessagesSent }),
            (0, r.jsx)(nD, { label: tb.intl.string(tf.default["f5S+pt"]), value: a?.numDaysInteracted }),
            (0, r.jsx)(nP, {
                label: tb.intl.string(aj.default["8XPMJj"]),
                icon: null != a ? (0, r.jsx)(nu, { guild: a.guild, size: 40 }) : (0, r.jsx)(nU, {}),
                name: null != a ? a.guild.name : tb.intl.string(tb.t.PoWNfe),
            }),
            (0, r.jsx)(nD, { label: tb.intl.string(tf.default.xVSlv3), value: t.emojis?.numEmojisSent }),
            (0, r.jsx)(nP, {
                label: tb.intl.string(aj.default["3sARW7"]),
                icon:
                    null != i
                        ? (0, r.jsx)(iW.A, {
                              emojiId: i.id,
                              emojiName: null == i.id ? i.name : void 0,
                              animated: i.animated,
                              alt: "",
                              className: nM.Kk,
                          })
                        : (0, r.jsx)(nU, {}),
                name:
                    null == i
                        ? tb.intl.string(tb.t.PoWNfe)
                        : null == i.id
                          ? nI.Ay.convertSurrogateToName(i.name)
                          : `:${i.name}:`,
            }),
            (0, r.jsx)(nD, { label: tb.intl.string(tf.default.y2Y1DD), value: t.games?.totalDaysPlayed }),
            (0, r.jsx)(nP, {
                label: tb.intl.string(aj.default.RbT4Zq),
                icon:
                    null != s
                        ? (0, r.jsx)("img", { src: s, alt: "", className: m()(nM.Kk, nM.Gt) })
                        : null == n
                          ? (0, r.jsx)(nU, {})
                          : (0, r.jsx)("div", {
                                className: m()(nM.Kk, nM.Gc),
                                children: (0, r.jsx)(rK.UnknownGameIcon, { size: "md", color: "currentColor" }),
                            }),
                name: null != n ? n.name : tb.intl.string(tb.t.PoWNfe),
            }),
        ],
    });
}
function nD(e) {
    let { label: t, value: a } = e;
    return (0, r.jsxs)("div", {
        className: nM.dJ,
        children: [
            (0, r.jsx)(tl, { variant: "heading-md/semibold", children: t }),
            (0, r.jsx)(tl, {
                variant: "heading-xxl/medium",
                className: nM.wk,
                children: Math.round(a ?? 0).toLocaleString(tb.intl.currentLocale),
            }),
        ],
    });
}
function nP(e) {
    let { label: t, icon: a, name: i } = e,
        n = p.useRef(null);
    return (0, r.jsx)(rX, {
        text: i,
        textRef: n,
        children: (e) => {
            let { tabIndex: s, className: c } = e;
            return (0, r.jsxs)("div", {
                className: m()(nM.dJ, nM.u4, c),
                tabIndex: s,
                children: [
                    (0, r.jsx)(tl, { variant: "heading-md/semibold", children: t }),
                    (0, r.jsxs)("div", {
                        className: nM.AS,
                        children: [
                            a,
                            (0, r.jsx)(tl, {
                                ref: n,
                                variant: "heading-xl/medium",
                                lineClamp: 1,
                                className: nM.TJ,
                                children: i,
                            }),
                        ],
                    }),
                ],
            });
        },
    });
}
function nU() {
    return (0, r.jsx)("div", {
        className: m()(nM.Kk, nM.Gc, nM.Wn),
        children: (0, r.jsx)(rK.UnknownGameIcon, { size: "lg", color: "currentColor" }),
    });
}
var nG = a(651946);
function nH() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.guilds?.guilds[0]),
        t = Math.round(e?.numDaysInteracted ?? 0),
        a = (0, Z.bD)(e?.numDaysInteractedPercentile),
        i = p.useRef(null);
    return (0, r.jsx)(ir, {
        children: (0, r.jsxs)("div", {
            className: nG.kL,
            children: [
                (0, r.jsxs)("div", {
                    className: nG.wx,
                    children: [
                        (0, r.jsxs)("div", {
                            className: nG.R_,
                            children: [
                                (0, r.jsx)(iy, { icon: aC.ServerIcon, children: tb.intl.string(tf.default["M+a+t1"]) }),
                                (0, r.jsx)(i$, { value: t }),
                            ],
                        }),
                        (0, r.jsx)(iT, {
                            children:
                                null != a
                                    ? tb.intl.format(tf.default.sIDTV1, {
                                          numDays: t,
                                          percent: a,
                                          percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                                      })
                                    : tb.intl.format(tf.default.nLCUQ4, { numDays: t }),
                        }),
                    ],
                }),
                null != e &&
                    (0, r.jsx)("div", {
                        className: nG.bU,
                        children: (0, r.jsx)(rX, {
                            text: e.guild.name,
                            textRef: i,
                            children: (t) => {
                                let { tabIndex: a, className: n } = t;
                                return (0, r.jsxs)("div", {
                                    className: m()(nG.Nr, n),
                                    style: { width: 360 },
                                    tabIndex: a,
                                    children: [
                                        (0, r.jsx)(nu, { guild: e.guild, size: 360 }),
                                        (0, r.jsxs)("div", {
                                            className: nG.zH,
                                            children: [
                                                (0, r.jsx)(tl, {
                                                    ref: i,
                                                    variant: "heading-xxl/medium",
                                                    className: nG.J5,
                                                    lineClamp: 1,
                                                    children: e.guild.name,
                                                }),
                                                (0, r.jsx)(nf, {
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
var nF = a(270704);
function nK(e) {
    let { voice: t } = e,
        a = Math.round(t?.totalVoiceMinutes ?? 0),
        i = (0, Z.bD)(t?.totalVoiceMinutesPercentile);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nF.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aT.MicrophoneIcon, children: tb.intl.string(tf.default["3/T12E"]) }),
                    (0, r.jsx)(i$, { value: a, alignment: "center" }),
                ],
            }),
            (0, r.jsx)(iT, {
                children:
                    null != i
                        ? tb.intl.format(tf.default.RqXsIs, {
                              percent: i,
                              percentHook: (e, t) => (0, r.jsx)(iY, { children: e }, t),
                          })
                        : tb.intl.format(tf.default.Y3poDW, { numMinutes: a }),
            }),
        ],
    });
}
function nB(e) {
    let { peakHour: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: nF.dJ,
                children: [
                    (0, r.jsx)(iy, { icon: aT.MicrophoneIcon, children: tb.intl.string(tf.default.ZCwB8J) }),
                    (0, r.jsx)(i8, { value: t }),
                ],
            }),
            (0, r.jsx)(iT, { children: tb.intl.string(tf.default.huiTne) }),
        ],
    });
}
function nz() {
    let e = (0, g.bG)([u.A], () => u.A.stats?.voice),
        t = (0, g.bG)([u.A], () => (0, Z.Kr)(u.A.stats)),
        a = (0, g.bG)([u.A], () => u.A.globalStats?.voice?.peakHourUtc),
        i = (0, Z.XF)(a)?.value,
        n = !t && null != i;
    return (0, r.jsxs)(ir, {
        children: [
            (0, r.jsx)(e5, {
                animatedSrc:
                    "https://cdn.discordapp.com/assets/content/04746dc04eab575d0168935af2b1b3f97e2e00439f84bd0f0474276e0c5a81dc.png",
                staticSrc:
                    "https://cdn.discordapp.com/assets/content/c4c2d6b631bff3da4e4bb9afffc8f89bc9fb6f76a2fcd824f8a7af83eb7f1e6b.png",
                className: nF.Tp,
            }),
            (0, r.jsx)("div", {
                className: nF.Qs,
                children: n ? (0, r.jsx)(nB, { peakHour: i }) : (0, r.jsx)(nK, { voice: e }),
            }),
        ],
    });
}
function nV(e) {
    let { route: t, onNextStep: a, onPreviousStep: i } = e;
    if (t === C.gr.HOME) return (0, r.jsx)(iV, { onStart: a });
    if (t === C.gr.INTRODUCTION) return (0, r.jsx)(id, {});
    let { statsScreen: n } = (0, C.UG)(t);
    switch (n) {
        case C.oI.VOICE_INTRO:
            return (0, r.jsx)(nw, {
                icon: aT.MicrophoneIcon,
                title: tb.intl.string(tf.default["/7XYsa"]),
                description: tb.intl.string(tf.default["X8/G/o"]),
            });
        case C.oI.VOICE:
            return (0, r.jsx)(nz, {});
        case C.oI.MESSAGES_INTRO:
            return (0, r.jsx)(nw, {
                icon: aE.ChatIcon,
                title: tb.intl.string(tf.default["2BuyVC"]),
                description: tb.intl.string(tf.default["kF+Y3a"]),
            });
        case C.oI.MESSAGES:
            return (0, r.jsx)(nc, {});
        case C.oI.SERVERS_INTRO:
            return (0, r.jsx)(nw, {
                icon: aC.ServerIcon,
                title: tb.intl.string(aj.default.F0fkrh),
                description: tb.intl.string(tf.default.Xg82Gy),
            });
        case C.oI.SERVERS:
            return (0, r.jsx)(nA, {});
        case C.oI.TOP_SERVER:
            return (0, r.jsx)(nH, {});
        case C.oI.EMOJI_INTRO:
            return (0, r.jsx)(nw, {
                icon: tr.EmojiSlightlySmilingFaceIcon,
                title: tb.intl.string(tf.default.ZTDCIv),
                description: tb.intl.string(tf.default.y8Sr8J),
            });
        case C.oI.EMOJI:
            return (0, r.jsx)(rh, {});
        case C.oI.GAMES_INTRO:
            return (0, r.jsx)(nw, {
                icon: aw.GameControllerIcon,
                title: tb.intl.string(tf.default.HM2fjf),
                description: tb.intl.string(tf.default.LQiFqJ),
            });
        case C.oI.GAMES:
            return (0, r.jsx)(ni, {});
        case C.oI.GAME_TIME:
            return (0, r.jsx)(rP, {});
        case C.oI.SQUAD:
        case C.oI.SIDEKICK:
            return (0, r.jsx)(rT, { route: t, onNextStep: a, onPreviousStep: i });
        case C.oI.SUMMARY:
            return (0, r.jsx)(nO, {});
        case C.oI.SHARE:
            return (0, r.jsx)(iP, {});
        default:
            return null;
    }
}
var nW = a(650809),
    nq = a(428692);
let nY = {
    [C.s9.FACE]: { icon: aT.MicrophoneIcon, label: tb.t.K3lovD },
    [C.s9.OUTFIT]: { icon: aE.ChatIcon, label: tb.t.OIgYlQ },
    [C.s9.HEADWEAR]: { icon: aC.ServerIcon, label: tb.t["7hB4kg"] },
    [C.s9.SHOES]: { icon: tr.EmojiSlightlySmilingFaceIcon, label: tb.t.sMOuuS },
    [C.s9.WEARABLE]: { icon: aw.GameControllerIcon, label: tb.t.URyqtP },
    [C.s9.AURA]: { icon: aA.CalendarIcon, label: tf.default.y2Y1DD },
    [C.s9.ASSEMBLED]: { icon: rp.FriendsIcon, label: tb.t.TdEu5X },
    [C.s9.FINALIZE]: { icon: nW.PaintPaletteIcon, label: tf.default.gmMD2I },
    [C.s9.SUMMARY]: { icon: ih.ExperimentalCheckpointIcon, label: aj.default.y4M1na },
};
function nX(e) {
    let {
            step: { icon: t, label: a, route: i },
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
        } = aJ({ source: d, onClick: () => l(i), disabled: s || !u });
    return (0, r.jsx)(aK.m, {
        text: "locked" === n ? null : o,
        ariaHidden: !0,
        children: (0, r.jsxs)(r_.D, {
            onPointerDown: u ? h : void 0,
            onKeyDown: u ? f : void 0,
            onClick: u ? b : void 0,
            tabIndex: u ? 0 : -1,
            role: "tab",
            "aria-selected": "active" === n,
            className: m()(nq.PM, { [nq.Xj]: "active" === n, [nq.CD]: u, [nq.vk]: u && !s }),
            "aria-label": o,
            "aria-disabled": "locked" === n || (u && s),
            "aria-describedby": u ? c : void 0,
            children: [
                (0, r.jsx)("div", { className: m()(nq.Om, { [nq.hZ]: "locked" !== n }) }),
                (0, r.jsx)(t, { size: "xs", color: "currentColor", className: nq.Kk }),
            ],
        }),
    });
}
function nZ(e) {
    let {
            flow: t,
            stats: a,
            activeRoute: i,
            isRouteBlocked: n,
            isCharacterExiting: s,
            blockedTraitDescriptionId: c,
            onRouteClick: d,
        } = e,
        l = (function (e, t) {
            let a = [];
            for (let i of (0, S.p5)({ flow: e, stats: t })) {
                let { characterStage: e } = (0, C.UG)(i),
                    t = nY[e];
                null != t && a.at(-1)?.stage !== e && a.push({ ...t, stage: e, route: i });
            }
            return a;
        })(t, a),
        { characterStage: o } = (0, C.UG)(i),
        h = l.findIndex((e) => {
            let { stage: t } = e;
            return t === o;
        }),
        [f, b] = p.useState(h);
    h > f && b(h);
    let _ = (0, g.bG)([u.A], () => u.A.isSaving);
    return -1 === h
        ? null
        : (0, r.jsx)("div", {
              className: nq.qB,
              role: "tablist",
              "aria-label": tb.intl.string(tf.default.DyMw85),
              children: l.map((e, t) =>
                  (0, r.jsx)(
                      nX,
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
var nQ = a(517782);
function nJ() {
    let e = p.useId(),
        t = p.useRef(null);
    return (p.useEffect(() => (A.O.moveTo?.(e, t.current), () => A.O.remove?.(e)), [e]), (0, r.jsx)(v.A, { ref: t }));
}
function n$(e) {
    let t,
        a,
        { onClose: i } = e;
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
        let i = [];
        return (
            Q.Jb.forEach((e) => {
                let { list: t } = e,
                    r = a[t][0];
                null != r && i.push(r.id);
            }),
            i
        );
    })),
        p.useEffect(() => {
            (0, X.E)(t);
        }, [t]));
    let n = (0, g.bG)([u.A], () => (0, S.bL)(u.A.stats)),
        [s, c] = (function (e) {
            let [t, a] = p.useState(() =>
                (function (e) {
                    let { character: t, progress: a, stats: i, isCharacterCreatorEnabled: r } = u.A,
                        n = null != t ? C.s9.SUMMARY : a?.stage;
                    return (
                        (0, S.p5)({ flow: e, stats: i, character: t, isCharacterCreatorEnabled: r }).find(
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
                [a, i] = p.useState(e),
                [r, n] = p.useState(!1);
            if (e !== a) {
                let r = (0, C.Rq)(a),
                    s = (0, C.Rq)(e);
                (i(e), n(!t && r && s));
            }
            return (
                p.useEffect(() => {
                    if (!r) return;
                    let e = setTimeout(() => n(!1), z.pS.duration);
                    return () => clearTimeout(e);
                }, [r, e]),
                r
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
                    (W.h.unsubscribe("CHECKPOINT_COMPLETE_SUCCESS", t), e && (0, q.hs)(V.w.CHECKPOINT_COMPLETED));
                }
            );
        }, []),
        (a = (0, g.bG)([d.A], () => d.A.isFocused() && d.A.isVisible())),
        p.useEffect(() => {
            h.A.setForeground(a);
        }, [a]));
    let { characterStage: b, statsScreen: _ } = (0, C.UG)(s),
        A = s === C.gr.HOME || null != _,
        P = A ? z.xk.STATS : l ? z.xk.CUSTOMIZATION_ROUTE_CHANGE : null,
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
                                { primaryBackgroundColor: i, shadowColor: r } = (0, E.j)(a);
                            return {
                                ...ah,
                                "--custom-checkpoint-primary": i,
                                "--custom-checkpoint-button-border": i,
                                "--custom-checkpoint-button-shadow": r,
                                "--custom-checkpoint-background-gradient-start": i,
                            };
                        default:
                            return ah;
                    }
                })(s, J),
            [s, J],
        ),
        ei = (function () {
            let { isMuted: e, volume: t } = (0, g.cf)([u.A], () => ({ isMuted: u.A.isMuted, volume: u.A.volume })),
                a = p.useRef(new Map()),
                i = p.useRef(null),
                r = p.useCallback(() => {
                    (i.current?.(), a.current.forEach((e) => e.pause()));
                }, []);
            return (
                p.useEffect(() => ((a.current = new Map(L.map((e) => [e, new Audio(e)]))), r), [r]),
                p.useEffect(() => {
                    a.current.forEach((a) => {
                        ((a.muted = e), (a.volume = t));
                    });
                }, [e, t]),
                p.useCallback(
                    (e) => {
                        var t;
                        let n;
                        (r(),
                            (t = (e) => {
                                let t = a.current.get(e);
                                null == t || u.A.isMuted || 0 === u.A.volume || ((t.currentTime = 0), t.play());
                            }),
                            (n = []),
                            e.forEach((e) => {
                                let { source: a, delayMs: i } = e;
                                i > 0 ? n.push(setTimeout(() => t(a), i)) : t(a);
                            }),
                            (i.current = () => n.forEach((e) => clearTimeout(e))));
                    },
                    [r],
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
                    let i = [];
                    return (
                        a === C.gr.INTRODUCTION
                            ? (i.push({ source: N, delayMs: 0 }),
                              i.push({ source: y, delayMs: 2500 }),
                              i.push({ source: T, delayMs: 2800 }))
                            : k(t) && D(a)
                              ? i.push({ source: M, delayMs: 0 })
                              : D(t) && k(a) && (i.push({ source: O, delayMs: 0 }), i.push({ source: y, delayMs: 0 })),
                        i
                    );
                })({ previousRoute: s, route: e });
                (null != t && ei(t), c(e));
            },
            [s, ei, c],
        ),
        eh = p.useCallback(
            (e) => {
                let t = (0, S.SK)({ flow: n, stats: H, currentRoute: s, direction: e });
                if (null == t) {
                    1 === e && i();
                    return;
                }
                eu(t);
            },
            [s, n, eu, i, H],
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
                i = (0, g.bG)([B.Ay], () => B.Ay.useReducedMotion),
                [r, n] = p.useState("none"),
                s = (0, K.A)(() => {
                    (n("none"), a());
                });
            p.useEffect(() => {
                if ("none" === r) return;
                let e = setTimeout(s, "beaming" === r ? 750 : 2e3);
                return () => clearTimeout(e);
            }, [r, s]);
            let c = (0, K.A)(() => {
                    i ? a() : n("loading_textures");
                }),
                d = (0, K.A)(() => {
                    n((e) => ("loading_textures" === e ? "beaming" : e));
                }),
                l = (0, K.A)(t);
            return (
                p.useEffect(() => {
                    "beaming" === r && l();
                }, [r, l]),
                { isCharacterExiting: "none" !== r, startExit: c, handleExitPlaying: d }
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
    return (0, r.jsx)(w.N, {
        theme: ea.NJ.DARK,
        children: (e) =>
            (0, r.jsx)(x.Jh, {
                children: (0, r.jsxs)("div", {
                    className: m()(e, nQ.kL),
                    style: et,
                    role: "dialog",
                    "aria-modal": !0,
                    "aria-label": tb.intl.string(aj.default["CdU/PF"]),
                    children: [
                        (0, r.jsx)(nJ, {}),
                        (0, r.jsxs)("div", {
                            className: nQ.$s,
                            children: [
                                (0, r.jsx)(aU, {}),
                                (0, r.jsx)(en.l, {
                                    size: "sm",
                                    "aria-label": tb.intl.string(tb.t.cpT0Cq),
                                    onClick: i,
                                    children: (0, r.jsx)(I.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            ],
                        }),
                        (0, r.jsx)(e6, {
                            stage: e_ ? C.s9.EXIT : b,
                            hiddenBy: P,
                            onExitPlaying: ex,
                            className: nQ.qd,
                            children:
                                U && (0, r.jsx)(nV, { route: C.gr.INTRODUCTION, onNextStep: ep, onPreviousStep: eb }),
                        }),
                        (0, r.jsx)(ed, {
                            visible: A,
                            enter: z.Jl,
                            exit: z.Jl,
                            hiddenScale: 1.02,
                            keepMounted: !0,
                            className: nQ.qd,
                            style: et,
                            children: (0, r.jsx)(er, { isVisible: A }),
                        }),
                        (0, r.jsx)(ed, {
                            visible: G && !l && !e_,
                            enter: z.eu,
                            exit: z.T5,
                            className: nQ.qd,
                            children: (0, r.jsx)(aM, { route: s }),
                        }),
                        (0, r.jsx)(ed, {
                            visible: A,
                            enter: z.I7,
                            exit: z.jd,
                            hiddenScale: 1.02,
                            mountAfterDelay: !0,
                            className: nQ.qd,
                            style: et,
                            children: (0, r.jsx)(nV, { route: s, onNextStep: ep, onPreviousStep: eb }),
                        }),
                        (0, r.jsx)(ie, {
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
                        (0, r.jsx)(ti, { activeRoute: s }),
                        (0, r.jsx)(nZ, {
                            flow: n,
                            stats: H,
                            activeRoute: s,
                            isRouteBlocked: null != ec,
                            isCharacterExiting: e_,
                            blockedTraitDescriptionId: eo,
                            onRouteClick: eA,
                        }),
                        null != ec && (0, r.jsx)(v.A, { id: el, children: (0, j.Cz)(ec) }),
                        (0, r.jsx)(x.P, {}),
                    ],
                }),
            }),
    });
}
var n0 = a(359527);
function n1() {
    if (l._.hasSubscribers(aZ.jej.MODAL_CLOSE)) return (l._.dispatch(aZ.jej.MODAL_CLOSE), !0);
    let e = (0, c.mU)(document.activeElement ?? document.body);
    return !!e?.hasSubscribers(aZ.jej.POPOUT_CLOSE) && (e.dispatch(aZ.jej.POPOUT_CLOSE), !0);
}
async function n2(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = await (0, o.nX)(t);
    return a === u.T.ERROR
        ? ((0, n.P0)({ text: tb.intl.string(tb.t.fEptJP), variant: "critical" }), !1)
        : a !== u.T.FETCHING &&
              (h.A.initialize({ isForeground: d.A.isFocused() && d.A.isVisible() }),
              (0, f.lw)(e),
              (0, b.rX)(e),
              (0, s.B8)(
                  (e) => {
                      let { closeLayer: t } = e;
                      return (0, r.jsx)(n$, { onClose: t });
                  },
                  { layerKey: n0.p, onEscape: n1 },
              ),
              !0);
}
