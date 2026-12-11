r.d(t, { pb: () => c, A: () => d });
class n extends Error {
    kind;
    constructor(e, t) {
        (super(t), (this.name = "ArboriumError"), (this.kind = e));
    }
}
function i(e, t) {
    if (0 === t.length) return [0, 0];
    let r = l.encode(t),
        n = e._malloc(r.length);
    return (e.HEAPU8.set(r, n), [n, r.length]);
}
async function a(e) {
    return e instanceof URL ? s(e) : e instanceof Uint8Array ? e : new Uint8Array(e);
}
async function o(e) {
    if ("string" == typeof e) return e;
    let t = await s(e);
    return u.decode(t);
}
async function s(e) {
    let t = await (async function () {
        return null;
    })();
    if (t) return t;
    let r = await fetch(e);
    if (!r.ok) throw new n("asset-fetch-failed", `failed to fetch ${e.href}: ${r.status} ${r.statusText}`);
    return new Uint8Array(await r.arrayBuffer());
}
let l = new TextEncoder(),
    u = new TextDecoder(),
    c = {
        ada: {
            languageId: "ada",
            languageExport: "tree_sitter_ada",
            wasm: new URL(r(864201), r.b),
            highlights: new URL(r(71940), r.b),
            locals: new URL(r(849443), r.b),
        },
        agda: {
            languageId: "agda",
            languageExport: "tree_sitter_agda",
            wasm: new URL(r(156659), r.b),
            highlights: new URL(r(543233), r.b),
        },
        asciidoc: {
            languageId: "asciidoc",
            languageExport: "tree_sitter_asciidoc",
            wasm: new URL(r(283163), r.b),
            highlights: new URL(r(439449), r.b),
        },
        asm: {
            languageId: "asm",
            languageExport: "tree_sitter_asm",
            wasm: new URL(r(408981), r.b),
            highlights: new URL(r(245527), r.b),
            injections: new URL(r(708938), r.b),
        },
        awk: {
            languageId: "awk",
            languageExport: "tree_sitter_awk",
            wasm: new URL(r(142781), r.b),
            highlights: new URL(r(867429), r.b),
        },
        bash: {
            languageId: "bash",
            languageExport: "tree_sitter_bash",
            wasm: new URL(r(570101), r.b),
            highlights: new URL(r(741220), r.b),
        },
        batch: {
            languageId: "batch",
            languageExport: "tree_sitter_batch",
            wasm: new URL(r(206041), r.b),
            highlights: new URL(r(264212), r.b),
        },
        c: {
            languageId: "c",
            languageExport: "tree_sitter_c",
            wasm: new URL(r(877869), r.b),
            highlights: new URL(r(916229), r.b),
        },
        "c-sharp": {
            languageId: "c-sharp",
            languageExport: "tree_sitter_c_sharp",
            wasm: new URL(r(269597), r.b),
            highlights: new URL(r(625660), r.b),
        },
        caddy: {
            languageId: "caddy",
            languageExport: "tree_sitter_caddy",
            wasm: new URL(r(507769), r.b),
            highlights: new URL(r(132615), r.b),
        },
        capnp: {
            languageId: "capnp",
            languageExport: "tree_sitter_capnp",
            wasm: new URL(r(617117), r.b),
            highlights: new URL(r(280034), r.b),
            injections: new URL(r(381527), r.b),
            locals: new URL(r(573169), r.b),
        },
        cedar: {
            languageId: "cedar",
            languageExport: "tree_sitter_cedar",
            wasm: new URL(r(691113), r.b),
            highlights: new URL(r(831247), r.b),
        },
        cedarschema: {
            languageId: "cedarschema",
            languageExport: "tree_sitter_cedarschema",
            wasm: new URL(r(173513), r.b),
            highlights: new URL(r(323024), r.b),
        },
        clojure: {
            languageId: "clojure",
            languageExport: "tree_sitter_clojure",
            wasm: new URL(r(496457), r.b),
            highlights: new URL(r(371940), r.b),
        },
        cmake: {
            languageId: "cmake",
            languageExport: "tree_sitter_cmake",
            wasm: new URL(r(669869), r.b),
            highlights: new URL(r(307739), r.b),
            injections: new URL(r(72134), r.b),
        },
        commonlisp: {
            languageId: "commonlisp",
            languageExport: "tree_sitter_commonlisp",
            wasm: new URL(r(548231), r.b),
            highlights: new URL(r(948643), r.b),
        },
        cpp: {
            languageId: "cpp",
            languageExport: "tree_sitter_cpp",
            wasm: new URL(r(277093), r.b),
            highlights: new URL(r(437381), r.b),
            injections: new URL(r(943132), r.b),
        },
        css: {
            languageId: "css",
            languageExport: "tree_sitter_css",
            wasm: new URL(r(794029), r.b),
            highlights: new URL(r(798484), r.b),
        },
        d: {
            languageId: "d",
            languageExport: "tree_sitter_d",
            wasm: new URL(r(126449), r.b),
            highlights: new URL(r(600324), r.b),
        },
        dart: {
            languageId: "dart",
            languageExport: "tree_sitter_dart",
            wasm: new URL(r(755583), r.b),
            highlights: new URL(r(819683), r.b),
        },
        devicetree: {
            languageId: "devicetree",
            languageExport: "tree_sitter_devicetree",
            wasm: new URL(r(28033), r.b),
            highlights: new URL(r(211568), r.b),
        },
        diff: {
            languageId: "diff",
            languageExport: "tree_sitter_diff",
            wasm: new URL(r(188047), r.b),
            highlights: new URL(r(927781), r.b),
        },
        dockerfile: {
            languageId: "dockerfile",
            languageExport: "tree_sitter_dockerfile",
            wasm: new URL(r(158257), r.b),
            highlights: new URL(r(534140), r.b),
        },
        dot: {
            languageId: "dot",
            languageExport: "tree_sitter_dot",
            wasm: new URL(r(788589), r.b),
            highlights: new URL(r(696079), r.b),
            injections: new URL(r(894242), r.b),
        },
        elisp: {
            languageId: "elisp",
            languageExport: "tree_sitter_elisp",
            wasm: new URL(r(110709), r.b),
            highlights: new URL(r(891067), r.b),
        },
        elixir: {
            languageId: "elixir",
            languageExport: "tree_sitter_elixir",
            wasm: new URL(r(184651), r.b),
            highlights: new URL(r(20057), r.b),
            injections: new URL(r(548456), r.b),
        },
        elm: {
            languageId: "elm",
            languageExport: "tree_sitter_elm",
            wasm: new URL(r(711193), r.b),
            highlights: new URL(r(481812), r.b),
            injections: new URL(r(720629), r.b),
            locals: new URL(r(34387), r.b),
        },
        erlang: {
            languageId: "erlang",
            languageExport: "tree_sitter_erlang",
            wasm: new URL(r(346351), r.b),
            highlights: new URL(r(641217), r.b),
        },
        fish: {
            languageId: "fish",
            languageExport: "tree_sitter_fish",
            wasm: new URL(r(278605), r.b),
            highlights: new URL(r(175072), r.b),
        },
        fsharp: {
            languageId: "fsharp",
            languageExport: "tree_sitter_fsharp",
            wasm: new URL(r(961505), r.b),
            highlights: new URL(r(396668), r.b),
            injections: new URL(r(902813), r.b),
            locals: new URL(r(118475), r.b),
        },
        gleam: {
            languageId: "gleam",
            languageExport: "tree_sitter_gleam",
            wasm: new URL(r(52029), r.b),
            highlights: new URL(r(465276), r.b),
            injections: new URL(r(971421), r.b),
            locals: new URL(r(153163), r.b),
        },
        glsl: {
            languageId: "glsl",
            languageExport: "tree_sitter_glsl",
            wasm: new URL(r(711933), r.b),
            highlights: new URL(r(706746), r.b),
        },
        go: {
            languageId: "go",
            languageExport: "tree_sitter_go",
            wasm: new URL(r(895413), r.b),
            highlights: new URL(r(535312), r.b),
        },
        graphql: {
            languageId: "graphql",
            languageExport: "tree_sitter_graphql",
            wasm: new URL(r(702842), r.b),
            highlights: new URL(r(142337), r.b),
        },
        groovy: {
            languageId: "groovy",
            languageExport: "tree_sitter_groovy",
            wasm: new URL(r(18281), r.b),
            highlights: new URL(r(644392), r.b),
            injections: new URL(r(948289), r.b),
        },
        haskell: {
            languageId: "haskell",
            languageExport: "tree_sitter_haskell",
            wasm: new URL(r(837945), r.b),
            highlights: new URL(r(710512), r.b),
            injections: new URL(r(877417), r.b),
            locals: new URL(r(977703), r.b),
        },
        hcl: {
            languageId: "hcl",
            languageExport: "tree_sitter_hcl",
            wasm: new URL(r(73501), r.b),
            highlights: new URL(r(205247), r.b),
        },
        hlsl: {
            languageId: "hlsl",
            languageExport: "tree_sitter_hlsl",
            wasm: new URL(r(717511), r.b),
            highlights: new URL(r(697757), r.b),
        },
        html: {
            languageId: "html",
            languageExport: "tree_sitter_html",
            wasm: new URL(r(463415), r.b),
            highlights: new URL(r(616903), r.b),
            injections: new URL(r(190714), r.b),
        },
        idris: {
            languageId: "idris",
            languageExport: "tree_sitter_idris",
            wasm: new URL(r(788593), r.b),
            highlights: new URL(r(403137), r.b),
        },
        ini: {
            languageId: "ini",
            languageExport: "tree_sitter_ini",
            wasm: new URL(r(229845), r.b),
            highlights: new URL(r(974294), r.b),
        },
        java: {
            languageId: "java",
            languageExport: "tree_sitter_java",
            wasm: new URL(r(175293), r.b),
            highlights: new URL(r(889886), r.b),
        },
        javascript: {
            languageId: "javascript",
            languageExport: "tree_sitter_javascript",
            wasm: new URL(r(235563), r.b),
            highlights: new URL(r(116273), r.b),
            injections: new URL(r(864160), r.b),
            locals: new URL(r(426374), r.b),
        },
        jinja2: {
            languageId: "jinja2",
            languageExport: "tree_sitter_jinja2",
            wasm: new URL(r(492077), r.b),
            highlights: new URL(r(983516), r.b),
        },
        jq: {
            languageId: "jq",
            languageExport: "tree_sitter_jq",
            wasm: new URL(r(672223), r.b),
            highlights: new URL(r(952399), r.b),
        },
        json: {
            languageId: "json",
            languageExport: "tree_sitter_json",
            wasm: new URL(r(685765), r.b),
            highlights: new URL(r(325944), r.b),
        },
        julia: {
            languageId: "julia",
            languageExport: "tree_sitter_julia",
            wasm: new URL(r(24933), r.b),
            highlights: new URL(r(944741), r.b),
        },
        kotlin: {
            languageId: "kotlin",
            languageExport: "tree_sitter_kotlin",
            wasm: new URL(r(105143), r.b),
            highlights: new URL(r(170935), r.b),
        },
        lean: {
            languageId: "lean",
            languageExport: "tree_sitter_lean",
            wasm: new URL(r(520381), r.b),
            highlights: new URL(r(794826), r.b),
        },
        lua: {
            languageId: "lua",
            languageExport: "tree_sitter_lua",
            wasm: new URL(r(411389), r.b),
            highlights: new URL(r(580990), r.b),
            injections: new URL(r(633835), r.b),
            locals: new URL(r(355413), r.b),
        },
        luau: {
            languageId: "luau",
            languageExport: "tree_sitter_luau",
            wasm: new URL(r(668863), r.b),
            highlights: new URL(r(675483), r.b),
            injections: new URL(r(439878), r.b),
            locals: new URL(r(913840), r.b),
        },
        markdown: {
            languageId: "markdown",
            languageExport: "tree_sitter_markdown",
            wasm: new URL(r(277291), r.b),
            highlights: new URL(r(453319), r.b),
            injections: new URL(r(27130), r.b),
        },
        markdown_inline: {
            languageId: "markdown_inline",
            languageExport: "tree_sitter_markdown_inline",
            wasm: new URL(r(65465), r.b),
            highlights: new URL(r(624379), r.b),
            injections: new URL(r(248230), r.b),
        },
        matlab: {
            languageId: "matlab",
            languageExport: "tree_sitter_matlab",
            wasm: new URL(r(144547), r.b),
            highlights: new URL(r(899351), r.b),
        },
        meson: {
            languageId: "meson",
            languageExport: "tree_sitter_meson",
            wasm: new URL(r(186125), r.b),
            highlights: new URL(r(815526), r.b),
        },
        ninja: {
            languageId: "ninja",
            languageExport: "tree_sitter_ninja",
            wasm: new URL(r(167981), r.b),
            highlights: new URL(r(457080), r.b),
        },
        nix: {
            languageId: "nix",
            languageExport: "tree_sitter_nix",
            wasm: new URL(r(331465), r.b),
            highlights: new URL(r(188215), r.b),
            injections: new URL(r(568170), r.b),
            locals: new URL(r(142804), r.b),
        },
        objc: {
            languageId: "objc",
            languageExport: "tree_sitter_objc",
            wasm: new URL(r(163922), r.b),
            highlights: new URL(r(15328), r.b),
            injections: new URL(r(118169), r.b),
            locals: new URL(r(787895), r.b),
        },
        ocaml: {
            languageId: "ocaml",
            languageExport: "tree_sitter_ocaml",
            wasm: new URL(r(350857), r.b),
            highlights: new URL(r(885772), r.b),
            locals: new URL(r(595451), r.b),
        },
        perl: {
            languageId: "perl",
            languageExport: "tree_sitter_perl",
            wasm: new URL(r(357119), r.b),
            highlights: new URL(r(583235), r.b),
            injections: new URL(r(912174), r.b),
        },
        php: {
            languageId: "php",
            languageExport: "tree_sitter_php",
            wasm: new URL(r(289065), r.b),
            highlights: new URL(r(461256), r.b),
            injections: new URL(r(850337), r.b),
        },
        postscript: {
            languageId: "postscript",
            languageExport: "tree_sitter_postscript",
            wasm: new URL(r(669431), r.b),
            highlights: new URL(r(262955), r.b),
        },
        powershell: {
            languageId: "powershell",
            languageExport: "tree_sitter_powershell",
            wasm: new URL(r(884383), r.b),
            highlights: new URL(r(595463), r.b),
        },
        prolog: {
            languageId: "prolog",
            languageExport: "tree_sitter_prolog",
            wasm: new URL(r(107275), r.b),
            highlights: new URL(r(737405), r.b),
        },
        python: {
            languageId: "python",
            languageExport: "tree_sitter_python",
            wasm: new URL(r(560093), r.b),
            highlights: new URL(r(538652), r.b),
        },
        query: {
            languageId: "query",
            languageExport: "tree_sitter_query",
            wasm: new URL(r(454045), r.b),
            highlights: new URL(r(382192), r.b),
            injections: new URL(r(180329), r.b),
        },
        r: {
            languageId: "r",
            languageExport: "tree_sitter_r",
            wasm: new URL(r(662893), r.b),
            highlights: new URL(r(79926), r.b),
            locals: new URL(r(271613), r.b),
        },
        rego: {
            languageId: "rego",
            languageExport: "tree_sitter_rego",
            wasm: new URL(r(693667), r.b),
            highlights: new URL(r(58581), r.b),
            locals: new URL(r(588498), r.b),
        },
        rescript: {
            languageId: "rescript",
            languageExport: "tree_sitter_rescript",
            wasm: new URL(r(376333), r.b),
            highlights: new URL(r(386144), r.b),
            injections: new URL(r(488985), r.b),
            locals: new URL(r(776311), r.b),
        },
        ron: {
            languageId: "ron",
            languageExport: "tree_sitter_ron",
            wasm: new URL(r(148597), r.b),
            highlights: new URL(r(457975), r.b),
        },
        ruby: {
            languageId: "ruby",
            languageExport: "tree_sitter_ruby",
            wasm: new URL(r(751389), r.b),
            highlights: new URL(r(759582), r.b),
        },
        rust: {
            languageId: "rust",
            languageExport: "tree_sitter_rust_orchard",
            wasm: new URL(r(56189), r.b),
            highlights: new URL(r(476932), r.b),
            injections: new URL(r(114277), r.b),
        },
        scala: {
            languageId: "scala",
            languageExport: "tree_sitter_scala",
            wasm: new URL(r(259837), r.b),
            highlights: new URL(r(217690), r.b),
            locals: new URL(r(298489), r.b),
        },
        scheme: {
            languageId: "scheme",
            languageExport: "tree_sitter_scheme",
            wasm: new URL(r(120943), r.b),
            highlights: new URL(r(558029), r.b),
        },
        scss: {
            languageId: "scss",
            languageExport: "tree_sitter_scss",
            wasm: new URL(r(393149), r.b),
            highlights: new URL(r(208810), r.b),
        },
        solidity: {
            languageId: "solidity",
            languageExport: "tree_sitter_solidity",
            wasm: new URL(r(801763), r.b),
            highlights: new URL(r(215455), r.b),
            locals: new URL(r(975404), r.b),
        },
        sparql: {
            languageId: "sparql",
            languageExport: "tree_sitter_sparql",
            wasm: new URL(r(878707), r.b),
            highlights: new URL(r(952743), r.b),
        },
        sql: {
            languageId: "sql",
            languageExport: "tree_sitter_sql",
            wasm: new URL(r(339053), r.b),
            highlights: new URL(r(919148), r.b),
        },
        "ssh-config": {
            languageId: "ssh-config",
            languageExport: "tree_sitter_ssh_config",
            wasm: new URL(r(857055), r.b),
            highlights: new URL(r(701217), r.b),
            injections: new URL(r(102224), r.b),
        },
        starlark: {
            languageId: "starlark",
            languageExport: "tree_sitter_starlark",
            wasm: new URL(r(30685), r.b),
            highlights: new URL(r(457061), r.b),
            injections: new URL(r(103431), r.b),
            locals: new URL(r(748801), r.b),
        },
        styx: {
            languageId: "styx",
            languageExport: "tree_sitter_styx",
            wasm: new URL(r(151241), r.b),
            highlights: new URL(r(336988), r.b),
            injections: new URL(r(833021), r.b),
        },
        svelte: {
            languageId: "svelte",
            languageExport: "tree_sitter_svelte",
            wasm: new URL(r(495543), r.b),
            highlights: new URL(r(281213), r.b),
            injections: new URL(r(433524), r.b),
            locals: new URL(r(58762), r.b),
        },
        swift: {
            languageId: "swift",
            languageExport: "tree_sitter_swift",
            wasm: new URL(r(854497), r.b),
            highlights: new URL(r(20407), r.b),
            injections: new URL(r(673834), r.b),
            locals: new URL(r(377428), r.b),
        },
        textproto: {
            languageId: "textproto",
            languageExport: "tree_sitter_textproto",
            wasm: new URL(r(489261), r.b),
            highlights: new URL(r(881035), r.b),
        },
        thrift: {
            languageId: "thrift",
            languageExport: "tree_sitter_thrift",
            wasm: new URL(r(945467), r.b),
            highlights: new URL(r(521789), r.b),
            injections: new URL(r(674100), r.b),
            locals: new URL(r(537930), r.b),
        },
        tlaplus: {
            languageId: "tlaplus",
            languageExport: "tree_sitter_tlaplus",
            wasm: new URL(r(736689), r.b),
            highlights: new URL(r(699107), r.b),
            locals: new URL(r(670568), r.b),
        },
        toml: {
            languageId: "toml",
            languageExport: "tree_sitter_toml",
            wasm: new URL(r(26429), r.b),
            highlights: new URL(r(57554), r.b),
        },
        tsx: {
            languageId: "tsx",
            languageExport: "tree_sitter_tsx",
            wasm: new URL(r(768341), r.b),
            highlights: new URL(r(415983), r.b),
            locals: new URL(r(576604), r.b),
        },
        typescript: {
            languageId: "typescript",
            languageExport: "tree_sitter_typescript",
            wasm: new URL(r(891979), r.b),
            highlights: new URL(r(31273), r.b),
            locals: new URL(r(130542), r.b),
        },
        typst: {
            languageId: "typst",
            languageExport: "tree_sitter_typst",
            wasm: new URL(r(96765), r.b),
            highlights: new URL(r(604718), r.b),
            injections: new URL(r(658779), r.b),
        },
        verilog: {
            languageId: "verilog",
            languageExport: "tree_sitter_verilog",
            wasm: new URL(r(289437), r.b),
            highlights: new URL(r(563546), r.b),
        },
        vhdl: {
            languageId: "vhdl",
            languageExport: "tree_sitter_vhdl",
            wasm: new URL(r(553665), r.b),
            highlights: new URL(r(300180), r.b),
        },
        vim: {
            languageId: "vim",
            languageExport: "tree_sitter_vim",
            wasm: new URL(r(940277), r.b),
            highlights: new URL(r(591604), r.b),
            injections: new URL(r(593621), r.b),
        },
        vue: {
            languageId: "vue",
            languageExport: "tree_sitter_vue",
            wasm: new URL(r(79285), r.b),
            highlights: new URL(r(25544), r.b),
            injections: new URL(r(94049), r.b),
        },
        wit: {
            languageId: "wit",
            languageExport: "tree_sitter_wit",
            wasm: new URL(r(704197), r.b),
            highlights: new URL(r(787392), r.b),
            injections: new URL(r(807417), r.b),
        },
        x86asm: {
            languageId: "x86asm",
            languageExport: "tree_sitter_x86asm",
            wasm: new URL(r(351207), r.b),
            highlights: new URL(r(939171), r.b),
        },
        xml: {
            languageId: "xml",
            languageExport: "tree_sitter_xml",
            wasm: new URL(r(235302), r.b),
            highlights: new URL(r(758589), r.b),
        },
        yaml: {
            languageId: "yaml",
            languageExport: "tree_sitter_yaml",
            wasm: new URL(r(283451), r.b),
            highlights: new URL(r(355369), r.b),
        },
        yuri: {
            languageId: "yuri",
            languageExport: "tree_sitter_yuri",
            wasm: new URL(r(659647), r.b),
            highlights: new URL(r(242725), r.b),
        },
        zig: {
            languageId: "zig",
            languageExport: "tree_sitter_zig",
            wasm: new URL(r(218069), r.b),
            highlights: new URL(r(150734), r.b),
            injections: new URL(r(15803), r.b),
        },
        zsh: {
            languageId: "zsh",
            languageExport: "tree_sitter_zsh",
            wasm: new URL(r(534933), r.b),
            highlights: new URL(r(960309), r.b),
        },
    };
async function d() {
    let e = await (async function () {
            return (await r.e(971895).then(r.bind(r, 742954))).default;
        })(),
        [t, n] = await Promise.all([a(new URL(r(558832), r.b)), a(new URL(r(951608), r.b))]),
        i = await e({ wasmBinary: t }),
        o = await i.loadWebAssemblyModule(n, { loadAsync: !0 });
    return new f(i, o);
}
class f {
    host;
    abi;
    constructor(e, t) {
        ((this.host = e), (this.abi = t));
    }
    async loadGrammar(e) {
        if (!e.languageId)
            throw new n(
                "grammar-registration-failed",
                "loadGrammar: languageId is required (must match the name referenced by injection queries)",
            );
        let [t, r, s, l] = await Promise.all([
                a(e.wasm),
                o(e.highlights),
                void 0 === e.injections ? "" : o(e.injections),
                void 0 === e.locals ? "" : o(e.locals),
            ]),
            u = (function (e, t) {
                if (void 0 !== t) {
                    let r = e[t];
                    if ("function" != typeof r)
                        throw new n(
                            "grammar-language-export-missing",
                            `grammar module has no function export named ${JSON.stringify(t)}`,
                        );
                    return r;
                }
                let r = Object.keys(e).filter((t) => t.startsWith("tree_sitter_") && "function" == typeof e[t]);
                if (0 === r.length)
                    throw new n(
                        "grammar-language-export-missing",
                        "grammar module has no function export starting with tree_sitter_",
                    );
                if (r.length > 1)
                    throw new n(
                        "grammar-language-export-missing",
                        `grammar module has multiple tree_sitter_* exports: ${r.join(", ")}. Pass options.languageExport to disambiguate.`,
                    );
                return e[r[0]];
            })(await this.host.loadWebAssemblyModule(t, { loadAsync: !0 }), e.languageExport)();
        if (!u) throw new n("grammar-registration-failed", "grammar tree_sitter_* export returned null");
        let [c, d] = i(this.host, e.languageId),
            [f, p] = i(this.host, r),
            [m, g] = i(this.host, s),
            [y, v] = i(this.host, l),
            b = 0;
        try {
            b = this.abi.arborium_rt_register_grammar(u, c, d, f, p, m, g, y, v);
        } finally {
            (c && this.host._free(c), f && this.host._free(f), m && this.host._free(m), y && this.host._free(y));
        }
        if (0 === b)
            throw new n(
                "grammar-registration-failed",
                "arborium_rt_register_grammar returned 0 (query compile failure, bad language ptr, or empty name?)",
            );
        return new h(this, b, u, e.languageId);
    }
}
class h {
    runtime;
    id;
    languagePtr;
    languageId;
    #e = !1;
    constructor(e, t, r, n) {
        ((this.runtime = e), (this.id = t), (this.languagePtr = r), (this.languageId = n));
    }
    createSession() {
        this.#t();
        let e = this.runtime.abi.arborium_rt_create_session(this.id);
        if (0 === e) throw new n("session-creation-failed", `arborium_rt_create_session(${this.id}) returned 0`);
        return new p(this, e);
    }
    unregister() {
        this.#e || (this.runtime.abi.arborium_rt_unregister_grammar(this.id), (this.#e = !0));
    }
    #t() {
        if (this.#e) throw new n("grammar-registration-failed", `grammar ${this.id} has been unregistered`);
    }
}
class p {
    grammar;
    id;
    #r = !1;
    constructor(e, t) {
        ((this.grammar = e), (this.id = t));
    }
    setText(e) {
        this.#t();
        let [t, r] = i(this.grammar.runtime.host, e);
        try {
            this.grammar.runtime.abi.arborium_rt_set_text(this.id, t, r);
        } finally {
            t && this.grammar.runtime.host._free(t);
        }
    }
    parse() {
        return (
            this.#t(),
            this.#n(
                "parse-failed",
                (e, t) => this.grammar.runtime.abi.arborium_rt_parse_utf16(this.id, e, t),
                (e) => (0 === e.length ? { spans: [], injections: [], fuel_used: 0, out_of_fuel: !1 } : JSON.parse(e)),
            )
        );
    }
    highlightToSpans(e = {}) {
        this.#t();
        let t = e.maxInjectionDepth ?? 3,
            r = this.#n(
                "highlight-failed",
                (e, r) => this.grammar.runtime.abi.arborium_rt_highlight_to_spans_utf16(this.id, t, e, r),
                (e) =>
                    0 === e.length
                        ? {
                              spans: [],
                              missing_injections: [],
                              out_of_fuel_languages: [],
                              fuel_used: 0,
                              parse_fuel_used: 0,
                          }
                        : JSON.parse(e),
            );
        return {
            spans: r.spans,
            missingInjections: r.missing_injections,
            outOfFuelLanguages: r.out_of_fuel_languages,
            fuelUsed: r.fuel_used,
            parseFuelUsed: r.parse_fuel_used,
        };
    }
    highlightToHtml(e = {}) {
        this.#t();
        let t = e.maxInjectionDepth ?? 3,
            r = e.format ?? { kind: "custom-elements" },
            { host: n } = this.grammar.runtime,
            { code: a, prefix: o } = (function (e) {
                switch (e.kind) {
                    case "custom-elements":
                        return { code: 0, prefix: "" };
                    case "custom-elements-with-prefix":
                        return { code: 1, prefix: e.prefix };
                    case "class-names":
                        return { code: 2, prefix: "" };
                    case "class-names-with-prefix":
                        return { code: 3, prefix: e.prefix };
                }
            })(r),
            [s, l] = i(n, o);
        try {
            let e = this.#n(
                "highlight-failed",
                (e, r) => this.grammar.runtime.abi.arborium_rt_highlight_to_html(this.id, t, a, s, l, e, r),
                (e) =>
                    0 === e.length
                        ? {
                              html: "",
                              missing_injections: [],
                              out_of_fuel_languages: [],
                              fuel_used: 0,
                              parse_fuel_used: 0,
                          }
                        : JSON.parse(e),
            );
            return {
                html: e.html,
                missingInjections: e.missing_injections,
                outOfFuelLanguages: e.out_of_fuel_languages,
                fuelUsed: e.fuel_used,
                parseFuelUsed: e.parse_fuel_used,
            };
        } finally {
            s && n._free(s);
        }
    }
    cancel() {
        (this.#t(), this.grammar.runtime.abi.arborium_rt_cancel(this.id));
    }
    free() {
        this.#r || (this.grammar.runtime.abi.arborium_rt_free_session(this.id), (this.#r = !0));
    }
    #t() {
        if (this.#r) throw new n("session-creation-failed", `session ${this.id} has been freed`);
    }
    #n(e, t, r) {
        let { host: i, abi: a } = this.grammar.runtime,
            o = i._malloc(4),
            s = i._malloc(4);
        try {
            let l = t(o, s);
            if (0 !== l) throw new n(e, `arborium_rt call returned status ${l}`);
            let c = i.getValue(o, "i32"),
                d = i.getValue(s, "i32");
            if (0 === d) return r("");
            try {
                return r(0 === d ? "" : u.decode(i.HEAPU8.subarray(c, c + d)));
            } finally {
                a.arborium_rt_free(c, d);
            }
        } finally {
            (i._free(o), i._free(s));
        }
    }
}
