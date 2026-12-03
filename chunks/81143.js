a.d(s, { pb: () => c, A: () => l });
class t extends Error {
    kind;
    constructor(e, s) {
        (super(s), (this.name = "ArboriumError"), (this.kind = e));
    }
}
function r(e, s) {
    if (0 === s.length) return [0, 0];
    let a = g.encode(s),
        t = e._malloc(a.length);
    return (e.HEAPU8.set(a, t), [t, a.length]);
}
async function n(e) {
    return e instanceof URL ? p(e) : e instanceof Uint8Array ? e : new Uint8Array(e);
}
async function i(e) {
    if ("string" == typeof e) return e;
    let s = await p(e);
    return o.decode(s);
}
async function p(e) {
    let s = await (async function () {
        return null;
    })();
    if (s) return s;
    let a = await fetch(e);
    if (!a.ok) throw new t("asset-fetch-failed", `failed to fetch ${e.href}: ${a.status} ${a.statusText}`);
    return new Uint8Array(await a.arrayBuffer());
}
let g = new TextEncoder(),
    o = new TextDecoder(),
    c = {
        ada: {
            languageId: "ada",
            languageExport: "tree_sitter_ada",
            wasm: new URL(a(864201), a.b),
            highlights: new URL(a(71940), a.b),
            locals: new URL(a(849443), a.b),
        },
        agda: {
            languageId: "agda",
            languageExport: "tree_sitter_agda",
            wasm: new URL(a(156659), a.b),
            highlights: new URL(a(543233), a.b),
        },
        asciidoc: {
            languageId: "asciidoc",
            languageExport: "tree_sitter_asciidoc",
            wasm: new URL(a(283163), a.b),
            highlights: new URL(a(439449), a.b),
        },
        asm: {
            languageId: "asm",
            languageExport: "tree_sitter_asm",
            wasm: new URL(a(408981), a.b),
            highlights: new URL(a(245527), a.b),
            injections: new URL(a(708938), a.b),
        },
        awk: {
            languageId: "awk",
            languageExport: "tree_sitter_awk",
            wasm: new URL(a(142781), a.b),
            highlights: new URL(a(867429), a.b),
        },
        bash: {
            languageId: "bash",
            languageExport: "tree_sitter_bash",
            wasm: new URL(a(570101), a.b),
            highlights: new URL(a(741220), a.b),
        },
        batch: {
            languageId: "batch",
            languageExport: "tree_sitter_batch",
            wasm: new URL(a(206041), a.b),
            highlights: new URL(a(264212), a.b),
        },
        c: {
            languageId: "c",
            languageExport: "tree_sitter_c",
            wasm: new URL(a(877869), a.b),
            highlights: new URL(a(916229), a.b),
        },
        "c-sharp": {
            languageId: "c-sharp",
            languageExport: "tree_sitter_c_sharp",
            wasm: new URL(a(269597), a.b),
            highlights: new URL(a(625660), a.b),
        },
        caddy: {
            languageId: "caddy",
            languageExport: "tree_sitter_caddy",
            wasm: new URL(a(507769), a.b),
            highlights: new URL(a(132615), a.b),
        },
        capnp: {
            languageId: "capnp",
            languageExport: "tree_sitter_capnp",
            wasm: new URL(a(617117), a.b),
            highlights: new URL(a(280034), a.b),
            injections: new URL(a(381527), a.b),
            locals: new URL(a(573169), a.b),
        },
        cedar: {
            languageId: "cedar",
            languageExport: "tree_sitter_cedar",
            wasm: new URL(a(691113), a.b),
            highlights: new URL(a(831247), a.b),
        },
        cedarschema: {
            languageId: "cedarschema",
            languageExport: "tree_sitter_cedarschema",
            wasm: new URL(a(173513), a.b),
            highlights: new URL(a(323024), a.b),
        },
        clojure: {
            languageId: "clojure",
            languageExport: "tree_sitter_clojure",
            wasm: new URL(a(496457), a.b),
            highlights: new URL(a(371940), a.b),
        },
        cmake: {
            languageId: "cmake",
            languageExport: "tree_sitter_cmake",
            wasm: new URL(a(669869), a.b),
            highlights: new URL(a(307739), a.b),
            injections: new URL(a(72134), a.b),
        },
        commonlisp: {
            languageId: "commonlisp",
            languageExport: "tree_sitter_commonlisp",
            wasm: new URL(a(548231), a.b),
            highlights: new URL(a(948643), a.b),
        },
        cpp: {
            languageId: "cpp",
            languageExport: "tree_sitter_cpp",
            wasm: new URL(a(277093), a.b),
            highlights: new URL(a(437381), a.b),
            injections: new URL(a(943132), a.b),
        },
        css: {
            languageId: "css",
            languageExport: "tree_sitter_css",
            wasm: new URL(a(794029), a.b),
            highlights: new URL(a(798484), a.b),
        },
        d: {
            languageId: "d",
            languageExport: "tree_sitter_d",
            wasm: new URL(a(126449), a.b),
            highlights: new URL(a(600324), a.b),
        },
        dart: {
            languageId: "dart",
            languageExport: "tree_sitter_dart",
            wasm: new URL(a(755583), a.b),
            highlights: new URL(a(819683), a.b),
        },
        devicetree: {
            languageId: "devicetree",
            languageExport: "tree_sitter_devicetree",
            wasm: new URL(a(28033), a.b),
            highlights: new URL(a(211568), a.b),
        },
        diff: {
            languageId: "diff",
            languageExport: "tree_sitter_diff",
            wasm: new URL(a(188047), a.b),
            highlights: new URL(a(927781), a.b),
        },
        dockerfile: {
            languageId: "dockerfile",
            languageExport: "tree_sitter_dockerfile",
            wasm: new URL(a(158257), a.b),
            highlights: new URL(a(534140), a.b),
        },
        dot: {
            languageId: "dot",
            languageExport: "tree_sitter_dot",
            wasm: new URL(a(788589), a.b),
            highlights: new URL(a(696079), a.b),
            injections: new URL(a(894242), a.b),
        },
        elisp: {
            languageId: "elisp",
            languageExport: "tree_sitter_elisp",
            wasm: new URL(a(110709), a.b),
            highlights: new URL(a(891067), a.b),
        },
        elixir: {
            languageId: "elixir",
            languageExport: "tree_sitter_elixir",
            wasm: new URL(a(184651), a.b),
            highlights: new URL(a(20057), a.b),
            injections: new URL(a(548456), a.b),
        },
        elm: {
            languageId: "elm",
            languageExport: "tree_sitter_elm",
            wasm: new URL(a(711193), a.b),
            highlights: new URL(a(481812), a.b),
            injections: new URL(a(720629), a.b),
            locals: new URL(a(34387), a.b),
        },
        erlang: {
            languageId: "erlang",
            languageExport: "tree_sitter_erlang",
            wasm: new URL(a(346351), a.b),
            highlights: new URL(a(641217), a.b),
        },
        fish: {
            languageId: "fish",
            languageExport: "tree_sitter_fish",
            wasm: new URL(a(278605), a.b),
            highlights: new URL(a(175072), a.b),
        },
        fsharp: {
            languageId: "fsharp",
            languageExport: "tree_sitter_fsharp",
            wasm: new URL(a(961505), a.b),
            highlights: new URL(a(396668), a.b),
            injections: new URL(a(902813), a.b),
            locals: new URL(a(118475), a.b),
        },
        gleam: {
            languageId: "gleam",
            languageExport: "tree_sitter_gleam",
            wasm: new URL(a(52029), a.b),
            highlights: new URL(a(465276), a.b),
            injections: new URL(a(971421), a.b),
            locals: new URL(a(153163), a.b),
        },
        glsl: {
            languageId: "glsl",
            languageExport: "tree_sitter_glsl",
            wasm: new URL(a(711933), a.b),
            highlights: new URL(a(706746), a.b),
        },
        go: {
            languageId: "go",
            languageExport: "tree_sitter_go",
            wasm: new URL(a(895413), a.b),
            highlights: new URL(a(535312), a.b),
        },
        graphql: {
            languageId: "graphql",
            languageExport: "tree_sitter_graphql",
            wasm: new URL(a(702842), a.b),
            highlights: new URL(a(142337), a.b),
        },
        groovy: {
            languageId: "groovy",
            languageExport: "tree_sitter_groovy",
            wasm: new URL(a(18281), a.b),
            highlights: new URL(a(644392), a.b),
            injections: new URL(a(948289), a.b),
        },
        haskell: {
            languageId: "haskell",
            languageExport: "tree_sitter_haskell",
            wasm: new URL(a(837945), a.b),
            highlights: new URL(a(710512), a.b),
            injections: new URL(a(877417), a.b),
            locals: new URL(a(977703), a.b),
        },
        hcl: {
            languageId: "hcl",
            languageExport: "tree_sitter_hcl",
            wasm: new URL(a(73501), a.b),
            highlights: new URL(a(205247), a.b),
        },
        hlsl: {
            languageId: "hlsl",
            languageExport: "tree_sitter_hlsl",
            wasm: new URL(a(717511), a.b),
            highlights: new URL(a(697757), a.b),
        },
        html: {
            languageId: "html",
            languageExport: "tree_sitter_html",
            wasm: new URL(a(463415), a.b),
            highlights: new URL(a(616903), a.b),
            injections: new URL(a(190714), a.b),
        },
        idris: {
            languageId: "idris",
            languageExport: "tree_sitter_idris",
            wasm: new URL(a(788593), a.b),
            highlights: new URL(a(403137), a.b),
        },
        ini: {
            languageId: "ini",
            languageExport: "tree_sitter_ini",
            wasm: new URL(a(229845), a.b),
            highlights: new URL(a(974294), a.b),
        },
        java: {
            languageId: "java",
            languageExport: "tree_sitter_java",
            wasm: new URL(a(175293), a.b),
            highlights: new URL(a(889886), a.b),
        },
        javascript: {
            languageId: "javascript",
            languageExport: "tree_sitter_javascript",
            wasm: new URL(a(235563), a.b),
            highlights: new URL(a(116273), a.b),
            injections: new URL(a(864160), a.b),
            locals: new URL(a(426374), a.b),
        },
        jinja2: {
            languageId: "jinja2",
            languageExport: "tree_sitter_jinja2",
            wasm: new URL(a(492077), a.b),
            highlights: new URL(a(983516), a.b),
        },
        jq: {
            languageId: "jq",
            languageExport: "tree_sitter_jq",
            wasm: new URL(a(672223), a.b),
            highlights: new URL(a(952399), a.b),
        },
        json: {
            languageId: "json",
            languageExport: "tree_sitter_json",
            wasm: new URL(a(685765), a.b),
            highlights: new URL(a(325944), a.b),
        },
        julia: {
            languageId: "julia",
            languageExport: "tree_sitter_julia",
            wasm: new URL(a(24933), a.b),
            highlights: new URL(a(944741), a.b),
        },
        kotlin: {
            languageId: "kotlin",
            languageExport: "tree_sitter_kotlin",
            wasm: new URL(a(105143), a.b),
            highlights: new URL(a(170935), a.b),
        },
        lean: {
            languageId: "lean",
            languageExport: "tree_sitter_lean",
            wasm: new URL(a(520381), a.b),
            highlights: new URL(a(794826), a.b),
        },
        lua: {
            languageId: "lua",
            languageExport: "tree_sitter_lua",
            wasm: new URL(a(411389), a.b),
            highlights: new URL(a(580990), a.b),
            injections: new URL(a(633835), a.b),
            locals: new URL(a(355413), a.b),
        },
        luau: {
            languageId: "luau",
            languageExport: "tree_sitter_luau",
            wasm: new URL(a(668863), a.b),
            highlights: new URL(a(675483), a.b),
            injections: new URL(a(439878), a.b),
            locals: new URL(a(913840), a.b),
        },
        markdown: {
            languageId: "markdown",
            languageExport: "tree_sitter_markdown",
            wasm: new URL(a(277291), a.b),
            highlights: new URL(a(453319), a.b),
            injections: new URL(a(27130), a.b),
        },
        markdown_inline: {
            languageId: "markdown_inline",
            languageExport: "tree_sitter_markdown_inline",
            wasm: new URL(a(65465), a.b),
            highlights: new URL(a(624379), a.b),
            injections: new URL(a(248230), a.b),
        },
        matlab: {
            languageId: "matlab",
            languageExport: "tree_sitter_matlab",
            wasm: new URL(a(144547), a.b),
            highlights: new URL(a(899351), a.b),
        },
        meson: {
            languageId: "meson",
            languageExport: "tree_sitter_meson",
            wasm: new URL(a(186125), a.b),
            highlights: new URL(a(815526), a.b),
        },
        ninja: {
            languageId: "ninja",
            languageExport: "tree_sitter_ninja",
            wasm: new URL(a(167981), a.b),
            highlights: new URL(a(457080), a.b),
        },
        nix: {
            languageId: "nix",
            languageExport: "tree_sitter_nix",
            wasm: new URL(a(331465), a.b),
            highlights: new URL(a(188215), a.b),
            injections: new URL(a(568170), a.b),
            locals: new URL(a(142804), a.b),
        },
        objc: {
            languageId: "objc",
            languageExport: "tree_sitter_objc",
            wasm: new URL(a(163922), a.b),
            highlights: new URL(a(15328), a.b),
            injections: new URL(a(118169), a.b),
            locals: new URL(a(787895), a.b),
        },
        ocaml: {
            languageId: "ocaml",
            languageExport: "tree_sitter_ocaml",
            wasm: new URL(a(350857), a.b),
            highlights: new URL(a(885772), a.b),
            locals: new URL(a(595451), a.b),
        },
        perl: {
            languageId: "perl",
            languageExport: "tree_sitter_perl",
            wasm: new URL(a(357119), a.b),
            highlights: new URL(a(583235), a.b),
            injections: new URL(a(912174), a.b),
        },
        php: {
            languageId: "php",
            languageExport: "tree_sitter_php",
            wasm: new URL(a(289065), a.b),
            highlights: new URL(a(461256), a.b),
            injections: new URL(a(850337), a.b),
        },
        postscript: {
            languageId: "postscript",
            languageExport: "tree_sitter_postscript",
            wasm: new URL(a(669431), a.b),
            highlights: new URL(a(262955), a.b),
        },
        powershell: {
            languageId: "powershell",
            languageExport: "tree_sitter_powershell",
            wasm: new URL(a(884383), a.b),
            highlights: new URL(a(595463), a.b),
        },
        prolog: {
            languageId: "prolog",
            languageExport: "tree_sitter_prolog",
            wasm: new URL(a(107275), a.b),
            highlights: new URL(a(737405), a.b),
        },
        python: {
            languageId: "python",
            languageExport: "tree_sitter_python",
            wasm: new URL(a(560093), a.b),
            highlights: new URL(a(538652), a.b),
        },
        query: {
            languageId: "query",
            languageExport: "tree_sitter_query",
            wasm: new URL(a(454045), a.b),
            highlights: new URL(a(382192), a.b),
            injections: new URL(a(180329), a.b),
        },
        r: {
            languageId: "r",
            languageExport: "tree_sitter_r",
            wasm: new URL(a(662893), a.b),
            highlights: new URL(a(79926), a.b),
            locals: new URL(a(271613), a.b),
        },
        rego: {
            languageId: "rego",
            languageExport: "tree_sitter_rego",
            wasm: new URL(a(693667), a.b),
            highlights: new URL(a(58581), a.b),
            locals: new URL(a(588498), a.b),
        },
        rescript: {
            languageId: "rescript",
            languageExport: "tree_sitter_rescript",
            wasm: new URL(a(376333), a.b),
            highlights: new URL(a(386144), a.b),
            injections: new URL(a(488985), a.b),
            locals: new URL(a(776311), a.b),
        },
        ron: {
            languageId: "ron",
            languageExport: "tree_sitter_ron",
            wasm: new URL(a(148597), a.b),
            highlights: new URL(a(457975), a.b),
        },
        ruby: {
            languageId: "ruby",
            languageExport: "tree_sitter_ruby",
            wasm: new URL(a(751389), a.b),
            highlights: new URL(a(759582), a.b),
        },
        rust: {
            languageId: "rust",
            languageExport: "tree_sitter_rust_orchard",
            wasm: new URL(a(56189), a.b),
            highlights: new URL(a(476932), a.b),
            injections: new URL(a(114277), a.b),
        },
        scala: {
            languageId: "scala",
            languageExport: "tree_sitter_scala",
            wasm: new URL(a(259837), a.b),
            highlights: new URL(a(217690), a.b),
            locals: new URL(a(298489), a.b),
        },
        scheme: {
            languageId: "scheme",
            languageExport: "tree_sitter_scheme",
            wasm: new URL(a(120943), a.b),
            highlights: new URL(a(558029), a.b),
        },
        scss: {
            languageId: "scss",
            languageExport: "tree_sitter_scss",
            wasm: new URL(a(393149), a.b),
            highlights: new URL(a(208810), a.b),
        },
        solidity: {
            languageId: "solidity",
            languageExport: "tree_sitter_solidity",
            wasm: new URL(a(801763), a.b),
            highlights: new URL(a(215455), a.b),
            locals: new URL(a(975404), a.b),
        },
        sparql: {
            languageId: "sparql",
            languageExport: "tree_sitter_sparql",
            wasm: new URL(a(878707), a.b),
            highlights: new URL(a(952743), a.b),
        },
        sql: {
            languageId: "sql",
            languageExport: "tree_sitter_sql",
            wasm: new URL(a(339053), a.b),
            highlights: new URL(a(919148), a.b),
        },
        "ssh-config": {
            languageId: "ssh-config",
            languageExport: "tree_sitter_ssh_config",
            wasm: new URL(a(857055), a.b),
            highlights: new URL(a(701217), a.b),
            injections: new URL(a(102224), a.b),
        },
        starlark: {
            languageId: "starlark",
            languageExport: "tree_sitter_starlark",
            wasm: new URL(a(30685), a.b),
            highlights: new URL(a(457061), a.b),
            injections: new URL(a(103431), a.b),
            locals: new URL(a(748801), a.b),
        },
        styx: {
            languageId: "styx",
            languageExport: "tree_sitter_styx",
            wasm: new URL(a(151241), a.b),
            highlights: new URL(a(336988), a.b),
            injections: new URL(a(833021), a.b),
        },
        svelte: {
            languageId: "svelte",
            languageExport: "tree_sitter_svelte",
            wasm: new URL(a(495543), a.b),
            highlights: new URL(a(281213), a.b),
            injections: new URL(a(433524), a.b),
            locals: new URL(a(58762), a.b),
        },
        swift: {
            languageId: "swift",
            languageExport: "tree_sitter_swift",
            wasm: new URL(a(854497), a.b),
            highlights: new URL(a(20407), a.b),
            injections: new URL(a(673834), a.b),
            locals: new URL(a(377428), a.b),
        },
        textproto: {
            languageId: "textproto",
            languageExport: "tree_sitter_textproto",
            wasm: new URL(a(489261), a.b),
            highlights: new URL(a(881035), a.b),
        },
        thrift: {
            languageId: "thrift",
            languageExport: "tree_sitter_thrift",
            wasm: new URL(a(945467), a.b),
            highlights: new URL(a(521789), a.b),
            injections: new URL(a(674100), a.b),
            locals: new URL(a(537930), a.b),
        },
        tlaplus: {
            languageId: "tlaplus",
            languageExport: "tree_sitter_tlaplus",
            wasm: new URL(a(736689), a.b),
            highlights: new URL(a(699107), a.b),
            locals: new URL(a(670568), a.b),
        },
        toml: {
            languageId: "toml",
            languageExport: "tree_sitter_toml",
            wasm: new URL(a(26429), a.b),
            highlights: new URL(a(57554), a.b),
        },
        tsx: {
            languageId: "tsx",
            languageExport: "tree_sitter_tsx",
            wasm: new URL(a(768341), a.b),
            highlights: new URL(a(415983), a.b),
            locals: new URL(a(576604), a.b),
        },
        typescript: {
            languageId: "typescript",
            languageExport: "tree_sitter_typescript",
            wasm: new URL(a(891979), a.b),
            highlights: new URL(a(31273), a.b),
            locals: new URL(a(130542), a.b),
        },
        typst: {
            languageId: "typst",
            languageExport: "tree_sitter_typst",
            wasm: new URL(a(96765), a.b),
            highlights: new URL(a(604718), a.b),
            injections: new URL(a(658779), a.b),
        },
        verilog: {
            languageId: "verilog",
            languageExport: "tree_sitter_verilog",
            wasm: new URL(a(289437), a.b),
            highlights: new URL(a(563546), a.b),
        },
        vhdl: {
            languageId: "vhdl",
            languageExport: "tree_sitter_vhdl",
            wasm: new URL(a(553665), a.b),
            highlights: new URL(a(300180), a.b),
        },
        vim: {
            languageId: "vim",
            languageExport: "tree_sitter_vim",
            wasm: new URL(a(940277), a.b),
            highlights: new URL(a(591604), a.b),
            injections: new URL(a(593621), a.b),
        },
        vue: {
            languageId: "vue",
            languageExport: "tree_sitter_vue",
            wasm: new URL(a(79285), a.b),
            highlights: new URL(a(25544), a.b),
            injections: new URL(a(94049), a.b),
        },
        wit: {
            languageId: "wit",
            languageExport: "tree_sitter_wit",
            wasm: new URL(a(704197), a.b),
            highlights: new URL(a(787392), a.b),
            injections: new URL(a(807417), a.b),
        },
        x86asm: {
            languageId: "x86asm",
            languageExport: "tree_sitter_x86asm",
            wasm: new URL(a(351207), a.b),
            highlights: new URL(a(939171), a.b),
        },
        xml: {
            languageId: "xml",
            languageExport: "tree_sitter_xml",
            wasm: new URL(a(235302), a.b),
            highlights: new URL(a(758589), a.b),
        },
        yaml: {
            languageId: "yaml",
            languageExport: "tree_sitter_yaml",
            wasm: new URL(a(283451), a.b),
            highlights: new URL(a(355369), a.b),
        },
        yuri: {
            languageId: "yuri",
            languageExport: "tree_sitter_yuri",
            wasm: new URL(a(659647), a.b),
            highlights: new URL(a(242725), a.b),
        },
        zig: {
            languageId: "zig",
            languageExport: "tree_sitter_zig",
            wasm: new URL(a(218069), a.b),
            highlights: new URL(a(150734), a.b),
            injections: new URL(a(15803), a.b),
        },
        zsh: {
            languageId: "zsh",
            languageExport: "tree_sitter_zsh",
            wasm: new URL(a(534933), a.b),
            highlights: new URL(a(960309), a.b),
        },
    };
async function l() {
    let e = await (async function () {
            return (await a.e(971895).then(a.bind(a, 742954))).default;
        })(),
        [s, t] = await Promise.all([n(new URL(a(558832), a.b)), n(new URL(a(951608), a.b))]),
        r = await e({ wasmBinary: s }),
        i = await r.loadWebAssemblyModule(t, { loadAsync: !0 });
    return new b(r, i);
}
class b {
    host;
    abi;
    constructor(e, s) {
        ((this.host = e), (this.abi = s));
    }
    async loadGrammar(e) {
        if (!e.languageId)
            throw new t(
                "grammar-registration-failed",
                "loadGrammar: languageId is required (must match the name referenced by injection queries)",
            );
        let [s, a, p, g] = await Promise.all([
                n(e.wasm),
                i(e.highlights),
                void 0 === e.injections ? "" : i(e.injections),
                void 0 === e.locals ? "" : i(e.locals),
            ]),
            o = (function (e, s) {
                if (void 0 !== s) {
                    let a = e[s];
                    if ("function" != typeof a)
                        throw new t(
                            "grammar-language-export-missing",
                            `grammar module has no function export named ${JSON.stringify(s)}`,
                        );
                    return a;
                }
                let a = Object.keys(e).filter((s) => s.startsWith("tree_sitter_") && "function" == typeof e[s]);
                if (0 === a.length)
                    throw new t(
                        "grammar-language-export-missing",
                        "grammar module has no function export starting with tree_sitter_",
                    );
                if (a.length > 1)
                    throw new t(
                        "grammar-language-export-missing",
                        `grammar module has multiple tree_sitter_* exports: ${a.join(", ")}. Pass options.languageExport to disambiguate.`,
                    );
                return e[a[0]];
            })(await this.host.loadWebAssemblyModule(s, { loadAsync: !0 }), e.languageExport)();
        if (!o) throw new t("grammar-registration-failed", "grammar tree_sitter_* export returned null");
        let [c, l] = r(this.host, e.languageId),
            [b, d] = r(this.host, a),
            [w, h] = r(this.host, p),
            [u, x] = r(this.host, g),
            f = 0;
        try {
            f = this.abi.arborium_rt_register_grammar(o, c, l, b, d, w, h, u, x);
        } finally {
            (c && this.host._free(c), b && this.host._free(b), w && this.host._free(w), u && this.host._free(u));
        }
        if (0 === f)
            throw new t(
                "grammar-registration-failed",
                "arborium_rt_register_grammar returned 0 (query compile failure, bad language ptr, or empty name?)",
            );
        return new m(this, f, o, e.languageId);
    }
}
class m {
    runtime;
    id;
    languagePtr;
    languageId;
    #e = !1;
    constructor(e, s, a, t) {
        ((this.runtime = e), (this.id = s), (this.languagePtr = a), (this.languageId = t));
    }
    createSession() {
        this.#s();
        let e = this.runtime.abi.arborium_rt_create_session(this.id);
        if (0 === e) throw new t("session-creation-failed", `arborium_rt_create_session(${this.id}) returned 0`);
        return new d(this, e);
    }
    unregister() {
        this.#e || (this.runtime.abi.arborium_rt_unregister_grammar(this.id), (this.#e = !0));
    }
    #s() {
        if (this.#e) throw new t("grammar-registration-failed", `grammar ${this.id} has been unregistered`);
    }
}
class d {
    grammar;
    id;
    #a = !1;
    constructor(e, s) {
        ((this.grammar = e), (this.id = s));
    }
    setText(e) {
        this.#s();
        let [s, a] = r(this.grammar.runtime.host, e);
        try {
            this.grammar.runtime.abi.arborium_rt_set_text(this.id, s, a);
        } finally {
            s && this.grammar.runtime.host._free(s);
        }
    }
    parse() {
        return (
            this.#s(),
            this.#t(
                "parse-failed",
                (e, s) => this.grammar.runtime.abi.arborium_rt_parse_utf16(this.id, e, s),
                (e) => (0 === e.length ? { spans: [], injections: [], fuel_used: 0, out_of_fuel: !1 } : JSON.parse(e)),
            )
        );
    }
    highlightToSpans(e = {}) {
        this.#s();
        let s = e.maxInjectionDepth ?? 3,
            a = this.#t(
                "highlight-failed",
                (e, a) => this.grammar.runtime.abi.arborium_rt_highlight_to_spans_utf16(this.id, s, e, a),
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
            spans: a.spans,
            missingInjections: a.missing_injections,
            outOfFuelLanguages: a.out_of_fuel_languages,
            fuelUsed: a.fuel_used,
            parseFuelUsed: a.parse_fuel_used,
        };
    }
    highlightToHtml(e = {}) {
        this.#s();
        let s = e.maxInjectionDepth ?? 3,
            a = e.format ?? { kind: "custom-elements" },
            { host: t } = this.grammar.runtime,
            { code: n, prefix: i } = (function (e) {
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
            })(a),
            [p, g] = r(t, i);
        try {
            let e = this.#t(
                "highlight-failed",
                (e, a) => this.grammar.runtime.abi.arborium_rt_highlight_to_html(this.id, s, n, p, g, e, a),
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
            p && t._free(p);
        }
    }
    cancel() {
        (this.#s(), this.grammar.runtime.abi.arborium_rt_cancel(this.id));
    }
    free() {
        this.#a || (this.grammar.runtime.abi.arborium_rt_free_session(this.id), (this.#a = !0));
    }
    #s() {
        if (this.#a) throw new t("session-creation-failed", `session ${this.id} has been freed`);
    }
    #t(e, s, a) {
        let { host: r, abi: n } = this.grammar.runtime,
            i = r._malloc(4),
            p = r._malloc(4);
        try {
            let g = s(i, p);
            if (0 !== g) throw new t(e, `arborium_rt call returned status ${g}`);
            let c = r.getValue(i, "i32"),
                l = r.getValue(p, "i32");
            if (0 === l) return a("");
            try {
                return a(0 === l ? "" : o.decode(r.HEAPU8.subarray(c, c + l)));
            } finally {
                n.arborium_rt_free(c, l);
            }
        } finally {
            (r._free(i), r._free(p));
        }
    }
}
