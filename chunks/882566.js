(t.r(r),
    t.d(r, { DaveModuleFactory: () => n }),
    t(323874),
    t(14289),
    t(35956),
    t(393431),
    t(532706),
    t(42231),
    t(232424),
    t(949626),
    t(767709),
    t(65162),
    t(321073),
    t(667532),
    t(938796));
let n = async function () {
    let e,
        r,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    var o,
        a,
        i,
        s,
        l,
        u,
        d,
        c,
        h,
        f,
        m,
        p,
        v,
        g,
        w,
        y,
        E,
        b,
        k,
        $,
        _,
        T,
        P,
        C,
        S,
        D,
        F,
        A,
        M,
        x,
        O = "./this.program",
        W = "";
    try {
        W = new URL(".", "file:///ci/build/discord/discord/discord_common/js/packages/libdave/package/wasm/libdave.js")
            .href;
    } catch {}
    o = async (e) => {
        var r = await fetch(e, { credentials: "same-origin" });
        if (r.ok) return r.arrayBuffer();
        throw Error(r.status + " : " + r.url);
    };
    var N = console.log.bind(console),
        R = console.error.bind(console),
        j = !1,
        z = !1;
    function B() {
        if (!l?.buffer?.resizable) {
            var e = F.buffer;
            ((l = new Int8Array(e)),
                (f = new Int16Array(e)),
                (n.HEAPU8 = d = new Uint8Array(e)),
                (m = new Uint16Array(e)),
                (u = new Int32Array(e)),
                (c = new Uint32Array(e)),
                (g = new Float32Array(e)),
                (w = new Float64Array(e)),
                (h = new BigInt64Array(e)),
                (p = new BigUint64Array(e)));
        }
    }
    function U(e) {
        throw (
            n.onAbort?.(e),
            (e = `Aborted(${e})`),
            R(e),
            (j = !0),
            (e += ". Build with -sASSERTIONS for more info."),
            z && $(),
            new WebAssembly.RuntimeError(e)
        );
    }
    var I = (e) => {
            for (; e.length > 0;) e.shift()(n);
        },
        V = [],
        L = [],
        H = () => {
            var e = u[ev.varargs >> 2];
            return ((ev.varargs += 4), e);
        },
        q = {
            isAbs: (e) => "/" === e.charAt(0),
            splitPath: (e) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1),
            normalizeArray: (e, r) => {
                for (var t = 0, n = e.length - 1; n >= 0; n--) {
                    var o = e[n];
                    "." === o ? e.splice(n, 1) : ".." === o ? (e.splice(n, 1), t++) : t && (e.splice(n, 1), t--);
                }
                if (r) for (; t; t--) e.unshift("..");
                return e;
            },
            normalize: (e) => {
                var r = q.isAbs(e),
                    t = "/" === e.slice(-1);
                return (
                    (e = q
                        .normalizeArray(
                            e.split("/").filter((e) => !!e),
                            !r,
                        )
                        .join("/")) ||
                        r ||
                        (e = "."),
                    e && t && (e += "/"),
                    (r ? "/" : "") + e
                );
            },
            dirname: (e) => {
                var r = q.splitPath(e),
                    t = r[0],
                    n = r[1];
                return t || n ? (n && (n = n.slice(0, -1)), t + n) : ".";
            },
            basename: (e) => e && e.match(/([^\/]+|\/)\/*$/)[1],
            join: function () {
                for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
                return q.normalize(r.join("/"));
            },
            join2: (e, r) => q.normalize(e + "/" + r),
        },
        G = (e) => (G = (e) => (crypto.getRandomValues(e), 0))(e),
        X = {
            resolve: function () {
                for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
                for (var n = "", o = !1, a = r.length - 1; a >= -1 && !o; a--) {
                    var i = a >= 0 ? r[a] : em.cwd();
                    if ("string" != typeof i) throw TypeError("Arguments to path.resolve must be strings");
                    if (!i) return "";
                    ((n = i + "/" + n), (o = q.isAbs(i)));
                }
                return (
                    (n = q
                        .normalizeArray(
                            n.split("/").filter((e) => !!e),
                            !o,
                        )
                        .join("/")),
                    (o ? "/" : "") + n || "."
                );
            },
            relative: (e, r) => {
                function t(e) {
                    for (var r = 0; r < e.length && "" === e[r]; r++);
                    for (var t = e.length - 1; t >= 0 && "" === e[t]; t--);
                    return r > t ? [] : e.slice(r, t - r + 1);
                }
                ((e = X.resolve(e).slice(1)), (r = X.resolve(r).slice(1)));
                for (
                    var n = t(e.split("/")), o = t(r.split("/")), a = Math.min(n.length, o.length), i = a, s = 0;
                    s < a;
                    s++
                )
                    if (n[s] !== o[s]) {
                        i = s;
                        break;
                    }
                for (var l = [], s = i; s < n.length; s++) l.push("..");
                return (l = l.concat(o.slice(i))).join("/");
            },
        },
        K = globalThis.TextDecoder && new TextDecoder(),
        Y = (e, r, t, n) => {
            var o = r + t;
            if (n) return o;
            for (; e[r] && !(r >= o);) ++r;
            return r;
        },
        Z = function (e) {
            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                t = arguments.length > 2 ? arguments[2] : void 0,
                n = arguments.length > 3 ? arguments[3] : void 0;
            var o = Y(e, r, t, n);
            if (o - r > 16 && e.buffer && K) return K.decode(e.subarray(r, o));
            for (var a = ""; r < o;) {
                var i = e[r++];
                if (!(128 & i)) {
                    a += String.fromCharCode(i);
                    continue;
                }
                var s = 63 & e[r++];
                if ((224 & i) == 192) {
                    a += String.fromCharCode(((31 & i) << 6) | s);
                    continue;
                }
                var l = 63 & e[r++];
                if (
                    (i =
                        (240 & i) == 224
                            ? ((15 & i) << 12) | (s << 6) | l
                            : ((7 & i) << 18) | (s << 12) | (l << 6) | (63 & e[r++])) < 65536
                )
                    a += String.fromCharCode(i);
                else {
                    var u = i - 65536;
                    a += String.fromCharCode(55296 | (u >> 10), 56320 | (1023 & u));
                }
            }
            return a;
        },
        J = [],
        Q = (e) => {
            for (var r = 0, t = 0; t < e.length; ++t) {
                var n = e.charCodeAt(t);
                n <= 127 ? r++ : n <= 2047 ? (r += 2) : n >= 55296 && n <= 57343 ? ((r += 4), ++t) : (r += 3);
            }
            return r;
        },
        ee = (e, r, t, n) => {
            if (!(n > 0)) return 0;
            for (var o = t, a = t + n - 1, i = 0; i < e.length; ++i) {
                var s = e.codePointAt(i);
                if (s <= 127) {
                    if (t >= a) break;
                    r[t++] = s;
                } else if (s <= 2047) {
                    if (t + 1 >= a) break;
                    ((r[t++] = 192 | (s >> 6)), (r[t++] = 128 | (63 & s)));
                } else if (s <= 65535) {
                    if (t + 2 >= a) break;
                    ((r[t++] = 224 | (s >> 12)), (r[t++] = 128 | ((s >> 6) & 63)), (r[t++] = 128 | (63 & s)));
                } else {
                    if (t + 3 >= a) break;
                    ((r[t++] = 240 | (s >> 18)),
                        (r[t++] = 128 | ((s >> 12) & 63)),
                        (r[t++] = 128 | ((s >> 6) & 63)),
                        (r[t++] = 128 | (63 & s)),
                        i++);
                }
            }
            return ((r[t] = 0), t - o);
        },
        er = (e, r, t) => {
            var n = Array(t > 0 ? t : Q(e) + 1),
                o = ee(e, n, 0, n.length);
            return (r && (n.length = o), n);
        },
        et = {
            ttys: [],
            init() {},
            shutdown() {},
            register(e, r) {
                ((et.ttys[e] = { input: [], output: [], ops: r }), em.registerDevice(e, et.stream_ops));
            },
            stream_ops: {
                open(e) {
                    var r = et.ttys[e.node.rdev];
                    if (!r) throw new em.ErrnoError(43);
                    ((e.tty = r), (e.seekable = !1));
                },
                close(e) {
                    e.tty.ops.fsync(e.tty);
                },
                fsync(e) {
                    e.tty.ops.fsync(e.tty);
                },
                read(e, r, t, n, o) {
                    if (!e.tty || !e.tty.ops.get_char) throw new em.ErrnoError(60);
                    for (var a, i = 0, s = 0; s < n; s++) {
                        try {
                            a = e.tty.ops.get_char(e.tty);
                        } catch (e) {
                            throw new em.ErrnoError(29);
                        }
                        if (void 0 === a && !i) throw new em.ErrnoError(6);
                        if (null == a || (i++, (r[t + s] = a), 10 === a)) break;
                    }
                    return (i && (e.node.atime = Date.now()), i);
                },
                write(e, r, t, n, o) {
                    if (!e.tty || !e.tty.ops.put_char) throw new em.ErrnoError(60);
                    try {
                        for (var a = 0; a < n; a++) e.tty.ops.put_char(e.tty, r[t + a]);
                    } catch (e) {
                        throw new em.ErrnoError(29);
                    }
                    return (n && (e.node.mtime = e.node.ctime = Date.now()), a);
                },
            },
            default_tty_ops: {
                get_char: (e) =>
                    (() => {
                        if (!J.length) {
                            var e = null;
                            if (
                                (globalThis.window?.prompt && null !== (e = window.prompt("Input: ")) && (e += "\n"),
                                !e)
                            )
                                return null;
                            J = er(e, !0);
                        }
                        return J.shift();
                    })(),
                put_char(e, r) {
                    null === r || 10 === r ? (N(Z(e.output)), (e.output = [])) : 0 != r && e.output.push(r);
                },
                fsync(e) {
                    e.output?.length > 0 && (N(Z(e.output)), (e.output = []));
                },
                ioctl_tcgets: (e) => ({
                    c_iflag: 25856,
                    c_oflag: 5,
                    c_cflag: 191,
                    c_lflag: 35387,
                    c_cc: [
                        3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                        0, 0, 0, 0,
                    ],
                }),
                ioctl_tcsets: (e, r, t) => 0,
                ioctl_tiocgwinsz: (e) => [24, 80],
            },
            default_tty1_ops: {
                put_char(e, r) {
                    null === r || 10 === r ? (R(Z(e.output)), (e.output = [])) : 0 != r && e.output.push(r);
                },
                fsync(e) {
                    e.output?.length > 0 && (R(Z(e.output)), (e.output = []));
                },
            },
        },
        en = (e, r) => Math.ceil(e / r) * r,
        eo = (e) => {
            let r;
            e = en(e, 65536);
            var t = k(65536, e);
            return (t && ((r = e), d.fill(0, t, t + r)), t);
        },
        ea = {
            ops_table: null,
            mount: (e) => ea.createNode(null, "/", 16895, 0),
            createNode(e, r, t, n) {
                if (em.isBlkdev(t) || em.isFIFO(t)) throw new em.ErrnoError(63);
                ea.ops_table ||= {
                    dir: {
                        node: {
                            getattr: ea.node_ops.getattr,
                            setattr: ea.node_ops.setattr,
                            lookup: ea.node_ops.lookup,
                            mknod: ea.node_ops.mknod,
                            rename: ea.node_ops.rename,
                            unlink: ea.node_ops.unlink,
                            rmdir: ea.node_ops.rmdir,
                            readdir: ea.node_ops.readdir,
                            symlink: ea.node_ops.symlink,
                        },
                        stream: { llseek: ea.stream_ops.llseek },
                    },
                    file: {
                        node: { getattr: ea.node_ops.getattr, setattr: ea.node_ops.setattr },
                        stream: {
                            llseek: ea.stream_ops.llseek,
                            read: ea.stream_ops.read,
                            write: ea.stream_ops.write,
                            mmap: ea.stream_ops.mmap,
                            msync: ea.stream_ops.msync,
                        },
                    },
                    link: {
                        node: {
                            getattr: ea.node_ops.getattr,
                            setattr: ea.node_ops.setattr,
                            readlink: ea.node_ops.readlink,
                        },
                        stream: {},
                    },
                    chrdev: {
                        node: { getattr: ea.node_ops.getattr, setattr: ea.node_ops.setattr },
                        stream: em.chrdev_stream_ops,
                    },
                };
                var o = em.createNode(e, r, t, n);
                return (
                    em.isDir(o.mode)
                        ? ((o.node_ops = ea.ops_table.dir.node),
                          (o.stream_ops = ea.ops_table.dir.stream),
                          (o.contents = {}))
                        : em.isFile(o.mode)
                          ? ((o.node_ops = ea.ops_table.file.node),
                            (o.stream_ops = ea.ops_table.file.stream),
                            (o.usedBytes = 0),
                            (o.contents = ea.emptyFileContents ??= new Uint8Array(0)))
                          : em.isLink(o.mode)
                            ? ((o.node_ops = ea.ops_table.link.node), (o.stream_ops = ea.ops_table.link.stream))
                            : em.isChrdev(o.mode) &&
                              ((o.node_ops = ea.ops_table.chrdev.node), (o.stream_ops = ea.ops_table.chrdev.stream)),
                    (o.atime = o.mtime = o.ctime = Date.now()),
                    e && ((e.contents[r] = o), (e.atime = e.mtime = e.ctime = o.atime)),
                    o
                );
            },
            getFileDataAsTypedArray: (e) => e.contents.subarray(0, e.usedBytes),
            expandFileStorage(e, r) {
                var t = e.contents.length;
                if (!(t >= r)) {
                    ((r = Math.max(r, (t * (t < 1048576 ? 2 : 1.125)) >>> 0)), t && (r = Math.max(r, 256)));
                    var n = ea.getFileDataAsTypedArray(e);
                    ((e.contents = new Uint8Array(r)), e.contents.set(n));
                }
            },
            resizeFileStorage(e, r) {
                if (e.usedBytes != r) {
                    var t = e.contents;
                    ((e.contents = new Uint8Array(r)),
                        e.contents.set(t.subarray(0, Math.min(r, e.usedBytes))),
                        (e.usedBytes = r));
                }
            },
            node_ops: {
                getattr(e) {
                    var r = {};
                    return (
                        (r.dev = em.isChrdev(e.mode) ? e.id : 1),
                        (r.ino = e.id),
                        (r.mode = e.mode),
                        (r.nlink = 1),
                        (r.uid = 0),
                        (r.gid = 0),
                        (r.rdev = e.rdev),
                        em.isDir(e.mode)
                            ? (r.size = 4096)
                            : em.isFile(e.mode)
                              ? (r.size = e.usedBytes)
                              : em.isLink(e.mode)
                                ? (r.size = e.link.length)
                                : (r.size = 0),
                        (r.atime = new Date(e.atime)),
                        (r.mtime = new Date(e.mtime)),
                        (r.ctime = new Date(e.ctime)),
                        (r.atimeMs = e.atime),
                        (r.mtimeMs = e.mtime),
                        (r.ctimeMs = e.ctime),
                        (r.blksize = 4096),
                        (r.blocks = Math.ceil(r.size / r.blksize)),
                        r
                    );
                },
                setattr(e, r) {
                    for (let t of ["mode", "atime", "mtime", "ctime"]) null != r[t] && (e[t] = r[t]);
                    void 0 !== r.size && ea.resizeFileStorage(e, r.size);
                },
                lookup(e, r) {
                    throw (
                        ea.doesNotExistError ||
                            ((ea.doesNotExistError = new em.ErrnoError(44)),
                            (ea.doesNotExistError.stack = "<generic error, no stack>")),
                        ea.doesNotExistError
                    );
                },
                mknod: (e, r, t, n) => ea.createNode(e, r, t, n),
                rename(e, r, t) {
                    var n;
                    try {
                        n = em.lookupNode(r, t);
                    } catch (e) {}
                    if (n && em.isDir(e.mode)) for (var o in n.contents) throw new em.ErrnoError(55);
                    (delete e.parent.contents[e.name],
                        (r.contents[t] = e),
                        (e.name = t),
                        (r.ctime = r.mtime = e.parent.ctime = e.parent.mtime = Date.now()));
                },
                unlink(e, r) {
                    (delete e.contents[r], (e.ctime = e.mtime = Date.now()));
                },
                rmdir(e, r) {
                    var t = em.lookupNode(e, r);
                    for (var n in t.contents) throw new em.ErrnoError(55);
                    (delete e.contents[r], (e.ctime = e.mtime = Date.now()));
                },
                readdir: (e) => [".", "..", ...Object.keys(e.contents)],
                symlink(e, r, t) {
                    var n = ea.createNode(e, r, 41471, 0);
                    return ((n.link = t), n);
                },
                readlink(e) {
                    if (!em.isLink(e.mode)) throw new em.ErrnoError(28);
                    return e.link;
                },
            },
            stream_ops: {
                read(e, r, t, n, o) {
                    var a = e.node.contents;
                    if (o >= e.node.usedBytes) return 0;
                    var i = Math.min(e.node.usedBytes - o, n);
                    return (r.set(a.subarray(o, o + i), t), i);
                },
                write(e, r, t, n, o, a) {
                    if ((r.buffer === l.buffer && (a = !1), !n)) return 0;
                    var i = e.node;
                    return (
                        (i.mtime = i.ctime = Date.now()),
                        a
                            ? ((i.contents = r.subarray(t, t + n)), (i.usedBytes = n))
                            : i.usedBytes || o
                              ? (ea.expandFileStorage(i, o + n),
                                i.contents.set(r.subarray(t, t + n), o),
                                (i.usedBytes = Math.max(i.usedBytes, o + n)))
                              : ((i.contents = r.slice(t, t + n)), (i.usedBytes = n)),
                        n
                    );
                },
                llseek(e, r, t) {
                    var n = r;
                    if (
                        (1 === t ? (n += e.position) : 2 === t && em.isFile(e.node.mode) && (n += e.node.usedBytes),
                        n < 0)
                    )
                        throw new em.ErrnoError(28);
                    return n;
                },
                mmap(e, r, t, n, o) {
                    if (!em.isFile(e.node.mode)) throw new em.ErrnoError(43);
                    var a,
                        i,
                        s = e.node.contents;
                    if (2 & o || s.buffer !== l.buffer) {
                        if (((i = !0), !(a = eo(r)))) throw new em.ErrnoError(48);
                        s &&
                            ((t > 0 || t + r < s.length) &&
                                (s = s.subarray ? s.subarray(t, t + r) : Array.prototype.slice.call(s, t, t + r)),
                            l.set(s, a));
                    } else ((i = !1), (a = s.byteOffset));
                    return { ptr: a, allocated: i };
                },
                msync: (e, r, t, n, o) => (ea.stream_ops.write(e, r, 0, n, t, !1), 0),
            },
        },
        ei = (e) => ("string" == typeof e && (e = er(e, !0)), e.subarray || (e = new Uint8Array(e)), e),
        es = (e, r) => {
            var t = 0;
            return (e && (t |= 365), r && (t |= 146), t);
        },
        el = function () {
            for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
            return em.createDataFile(...r);
        },
        eu = null,
        ed = 0,
        ec = null,
        eh = [],
        ef = async (e, r, t, a, i, s, l, u) => {
            var d = r ? X.resolve(q.join2(e, r)) : e;
            (ed || (eu = new Promise((e) => (ec = e))), ed++, n.monitorRunDependencies?.(ed));
            try {
                var c = t;
                ("string" == typeof t && (c = await (async (e) => new Uint8Array(await o(e)))(t)),
                    (c = await (async (e, r) => {
                        for (var t of ("u" > typeof Browser && Browser.init(), eh))
                            if (t.canHandle(r)) return t.handle(e, r);
                        return e;
                    })(c, d)),
                    u?.(),
                    s || el(e, r, c, a, i, l));
            } finally {
                (ed--, n.monitorRunDependencies?.(ed), ed || ec());
            }
        },
        em = {
            root: null,
            mounts: [],
            devices: {},
            streams: [],
            nextInode: 1,
            nameTable: [],
            currentPath: "/",
            initialized: !1,
            ignorePermissions: !0,
            filesystems: null,
            syncFSRequests: 0,
            ErrnoError: class {
                name = "ErrnoError";
                constructor(e) {
                    this.errno = e;
                }
            },
            FSStream: class {
                shared = {};
                get object() {
                    return this.node;
                }
                set object(e) {
                    this.node = e;
                }
                get isRead() {
                    return (2097155 & this.flags) != 1;
                }
                get isWrite() {
                    return (2097155 & this.flags) != 0;
                }
                get isAppend() {
                    return 1024 & this.flags;
                }
                get flags() {
                    return this.shared.flags;
                }
                set flags(e) {
                    this.shared.flags = e;
                }
                get position() {
                    return this.shared.position;
                }
                set position(e) {
                    this.shared.position = e;
                }
            },
            FSNode: class {
                node_ops = {};
                stream_ops = {};
                readMode = 365;
                writeMode = 146;
                mounted = null;
                constructor(e, r, t, n) {
                    (e || (e = this),
                        (this.parent = e),
                        (this.mount = e.mount),
                        (this.id = em.nextInode++),
                        (this.name = r),
                        (this.mode = t),
                        (this.rdev = n),
                        (this.atime = this.mtime = this.ctime = Date.now()));
                }
                get read() {
                    return (this.mode & this.readMode) === this.readMode;
                }
                set read(e) {
                    e ? (this.mode |= this.readMode) : (this.mode &= ~this.readMode);
                }
                get write() {
                    return (this.mode & this.writeMode) === this.writeMode;
                }
                set write(e) {
                    e ? (this.mode |= this.writeMode) : (this.mode &= ~this.writeMode);
                }
                get isFolder() {
                    return em.isDir(this.mode);
                }
                get isDevice() {
                    return em.isChrdev(this.mode);
                }
                addListener(e) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    var t = { cb: e, exclusive: r },
                        n = (this.listeners ??= new Set());
                    return (n.add(t), { listeners: n, entry: t });
                }
                notifyListeners(e) {
                    if (this.listeners) {
                        for (var r of this.listeners) r.exclusive ? (t ||= []).push(r) : r.cb(e);
                        if (t) {
                            var t,
                                n = (this.exclTurn || 0) % t.length;
                            ((this.exclTurn = n + 1), t[n].cb(e));
                        }
                    }
                }
            },
            lookupPath(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (!e) throw new em.ErrnoError(44);
                ((r.follow_mount ??= !0), q.isAbs(e) || (e = em.cwd() + "/" + e));
                e: for (var t = 0; t < 40; t++) {
                    for (var n = e.split("/").filter((e) => !!e), o = em.root, a = "/", i = 0; i < n.length; i++) {
                        var s = i === n.length - 1;
                        if (s && r.parent) break;
                        if ("." !== n[i]) {
                            if (".." === n[i]) {
                                if (((a = q.dirname(a)), em.isRoot(o))) {
                                    ((e = a + "/" + n.slice(i + 1).join("/")), t--);
                                    continue e;
                                }
                                o = o.parent;
                                continue;
                            }
                            a = q.join2(a, n[i]);
                            try {
                                o = em.lookupNode(o, n[i]);
                            } catch (e) {
                                if (e?.errno === 44 && s && r.noent_okay) return { path: a };
                                throw e;
                            }
                            if (
                                (em.isMountpoint(o) && (!s || r.follow_mount) && (o = o.mounted.root),
                                em.isLink(o.mode) && (!s || r.follow))
                            ) {
                                if (!o.node_ops.readlink) throw new em.ErrnoError(52);
                                var l = o.node_ops.readlink(o);
                                (q.isAbs(l) || (l = q.dirname(a) + "/" + l), (e = l + "/" + n.slice(i + 1).join("/")));
                                continue e;
                            }
                        }
                    }
                    return { path: a, node: o };
                }
                throw new em.ErrnoError(32);
            },
            getPath(e) {
                for (var r; ;) {
                    if (em.isRoot(e)) {
                        var t = e.mount.mountpoint;
                        if (!r) return t;
                        return "/" !== t[t.length - 1] ? `${t}/${r}` : t + r;
                    }
                    ((r = r ? `${e.name}/${r}` : e.name), (e = e.parent));
                }
            },
            hashName(e, r) {
                for (var t = 0, n = 0; n < r.length; n++) t = ((t << 5) - t + r.charCodeAt(n)) | 0;
                return ((e + t) >>> 0) % em.nameTable.length;
            },
            hashAddNode(e) {
                var r = em.hashName(e.parent.id, e.name);
                ((e.name_next = em.nameTable[r]), (em.nameTable[r] = e));
            },
            hashRemoveNode(e) {
                var r = em.hashName(e.parent.id, e.name);
                if (em.nameTable[r] === e) em.nameTable[r] = e.name_next;
                else
                    for (var t = em.nameTable[r]; t;) {
                        if (t.name_next === e) {
                            t.name_next = e.name_next;
                            break;
                        }
                        t = t.name_next;
                    }
            },
            lookupNode(e, r) {
                var t = em.mayLookup(e);
                if (t) throw new em.ErrnoError(t);
                for (var n = em.hashName(e.id, r), o = em.nameTable[n]; o; o = o.name_next) {
                    var a = o.name;
                    if (o.parent.id === e.id && a === r) return o;
                }
                return em.lookup(e, r);
            },
            createNode(e, r, t, n) {
                var o = new em.FSNode(e, r, t, n);
                return (em.hashAddNode(o), o);
            },
            destroyNode(e) {
                em.hashRemoveNode(e);
            },
            isRoot: (e) => e === e.parent,
            isMountpoint: (e) => !!e.mounted,
            isFile: (e) => (61440 & e) == 32768,
            isDir: (e) => (61440 & e) == 16384,
            isLink: (e) => (61440 & e) == 40960,
            isChrdev: (e) => (61440 & e) == 8192,
            isBlkdev: (e) => (61440 & e) == 24576,
            isFIFO: (e) => (61440 & e) == 4096,
            isSocket: (e) => (49152 & e) == 49152,
            flagsToPermissionString(e) {
                var r = ["r", "w", "rw"][3 & e];
                return (512 & e && (r += "w"), r);
            },
            nodePermissions: (e, r) =>
                em.ignorePermissions
                    ? 0
                    : (r.includes("r") && !(292 & e.mode)) ||
                        (r.includes("w") && !(146 & e.mode)) ||
                        (r.includes("x") && !(73 & e.mode))
                      ? 2
                      : 0,
            mayLookup(e) {
                if (!em.isDir(e.mode)) return 54;
                var r = em.nodePermissions(e, "x");
                return r || 2 * !e.node_ops.lookup;
            },
            mayCreate(e, r) {
                if (!em.isDir(e.mode)) return 54;
                try {
                    return (em.lookupNode(e, r), 20);
                } catch (e) {}
                return em.nodePermissions(e, "wx");
            },
            mayDelete(e, r, t) {
                try {
                    n = em.lookupNode(e, r);
                } catch (e) {
                    return e.errno;
                }
                var n,
                    o = em.nodePermissions(e, "wx");
                if (o) return o;
                if (t) {
                    if (!em.isDir(n.mode)) return 54;
                    if (em.isRoot(n) || em.getPath(n) === em.cwd()) return 10;
                } else if (em.isDir(n.mode)) return 31;
                return 0;
            },
            mayOpen(e, r) {
                if (!e) return 44;
                if (em.isLink(e.mode)) return 32;
                var t = em.flagsToPermissionString(r);
                return em.isDir(e.mode) && ("r" !== t || 576 & r) ? 31 : em.nodePermissions(e, t);
            },
            checkOpExists(e, r) {
                if (!e) throw new em.ErrnoError(r);
                return e;
            },
            MAX_OPEN_FDS: 4096,
            nextfd() {
                for (var e = 0; e <= em.MAX_OPEN_FDS; e++) if (!em.streams[e]) return e;
                throw new em.ErrnoError(33);
            },
            getStreamChecked(e) {
                var r = em.getStream(e);
                if (!r) throw new em.ErrnoError(8);
                return r;
            },
            getStream: (e) => em.streams[e],
            createStream(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
                return (
                    (e = Object.assign(new em.FSStream(), e)),
                    -1 == r && (r = em.nextfd()),
                    (e.fd = r),
                    (em.streams[r] = e),
                    e
                );
            },
            closeStream(e) {
                em.streams[e] = null;
            },
            dupStream(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
                var t = em.createStream(e, r);
                return (t.stream_ops?.dup?.(t), t);
            },
            doSetAttr(e, r, t) {
                var n = e?.stream_ops.setattr,
                    o = n ? e : r;
                ((n ??= r.node_ops.setattr), em.checkOpExists(n, 63));
                try {
                    n(o, t);
                } catch (e) {
                    if (e instanceof RangeError) throw new em.ErrnoError(22);
                    throw e;
                }
            },
            chrdev_stream_ops: {
                open(e) {
                    var r = em.getDevice(e.node.rdev);
                    ((e.stream_ops = r.stream_ops), e.stream_ops.open?.(e));
                },
                llseek() {
                    throw new em.ErrnoError(70);
                },
            },
            major: (e) => e >> 8,
            minor: (e) => 255 & e,
            makedev: (e, r) => (e << 8) | r,
            registerDevice(e, r) {
                em.devices[e] = { stream_ops: r };
            },
            getDevice: (e) => em.devices[e],
            getMounts(e) {
                for (var r = [], t = [e]; t.length;) {
                    var n = t.pop();
                    (r.push(n), t.push(...n.mounts));
                }
                return r;
            },
            syncfs(e, r) {
                ("function" == typeof e && ((r = e), (e = !1)),
                    em.syncFSRequests++,
                    em.syncFSRequests > 1 &&
                        R(
                            `warning: ${em.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`,
                        ));
                var t = em.getMounts(em.root.mount),
                    n = 0;
                function o(e) {
                    return (em.syncFSRequests--, r(e));
                }
                function a(e) {
                    if (e) return a.errored ? void 0 : ((a.errored = !0), o(e));
                    ++n >= t.length && o(null);
                }
                for (var i of t) i.type.syncfs ? i.type.syncfs(i, e, a) : a(null);
            },
            mount(e, r, t) {
                var n,
                    o = "/" === t,
                    a = !t;
                if (o && em.root) throw new em.ErrnoError(10);
                if (!o && !a) {
                    var i = em.lookupPath(t, { follow_mount: !1 });
                    if (((t = i.path), (n = i.node), em.isMountpoint(n))) throw new em.ErrnoError(10);
                    if (!em.isDir(n.mode)) throw new em.ErrnoError(54);
                }
                var s = { type: e, opts: r, mountpoint: t, mounts: [] },
                    l = e.mount(s);
                return (
                    (l.mount = s),
                    (s.root = l),
                    o ? (em.root = l) : n && ((n.mounted = s), n.mount && n.mount.mounts.push(s)),
                    l
                );
            },
            unmount(e) {
                var r = em.lookupPath(e, { follow_mount: !1 });
                if (!em.isMountpoint(r.node)) throw new em.ErrnoError(28);
                var t = r.node,
                    n = t.mounted,
                    o = em.getMounts(n);
                for (var [a, i] of Object.entries(em.nameTable))
                    for (; i;) {
                        var s = i.name_next;
                        (o.includes(i.mount) && em.destroyNode(i), (i = s));
                    }
                t.mounted = null;
                var l = t.mount.mounts.indexOf(n);
                t.mount.mounts.splice(l, 1);
            },
            lookup: (e, r) => e.node_ops.lookup(e, r),
            mknod(e, r, t) {
                var n = em.lookupPath(e, { parent: !0 }).node,
                    o = q.basename(e);
                if (!o) throw new em.ErrnoError(28);
                if ("." === o || ".." === o) throw new em.ErrnoError(20);
                var a = em.mayCreate(n, o);
                if (a) throw new em.ErrnoError(a);
                if (!n.node_ops.mknod) throw new em.ErrnoError(63);
                return n.node_ops.mknod(n, o, r, t);
            },
            statfs: (e) => em.statfsNode(em.lookupPath(e, { follow: !0 }).node),
            statfsStream: (e) => em.statfsNode(e.node),
            statfsNode(e) {
                var r = {
                    bsize: 4096,
                    frsize: 4096,
                    blocks: 1e6,
                    bfree: 5e5,
                    bavail: 5e5,
                    files: em.nextInode,
                    ffree: em.nextInode - 1,
                    fsid: 42,
                    flags: 2,
                    namelen: 255,
                };
                return (e.node_ops.statfs && Object.assign(r, e.node_ops.statfs(e.mount.opts.root)), r);
            },
            create(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 438;
                return ((r &= 4095), (r |= 32768), em.mknod(e, r, 0));
            },
            mkdir(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 511;
                return ((r &= 1023), (r |= 16384), em.mknod(e, r, 0));
            },
            mkdirTree(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 511;
                var t = e.split("/"),
                    n = "";
                for (var o of t)
                    if (o) {
                        ((n || q.isAbs(e)) && (n += "/"), (n += o));
                        try {
                            em.mkdir(n, r);
                        } catch (e) {
                            if (20 != e.errno) throw e;
                        }
                    }
            },
            mkdev: (e, r, t) => (void 0 === t && ((t = r), (r = 438)), (r |= 8192), em.mknod(e, r, t)),
            symlink(e, r) {
                if (!X.resolve(e)) throw new em.ErrnoError(44);
                var t = em.lookupPath(r, { parent: !0 }).node;
                if (!t) throw new em.ErrnoError(44);
                var n = q.basename(r),
                    o = em.mayCreate(t, n);
                if (o) throw new em.ErrnoError(o);
                if (!t.node_ops.symlink) throw new em.ErrnoError(63);
                return t.node_ops.symlink(t, n, e);
            },
            link(e, r, t) {
                var n = em.lookupPath(r, { parent: !0 }).node;
                if (!n) throw new em.ErrnoError(44);
                var o = q.basename(r),
                    a = em.mayCreate(n, o);
                if (a) throw new em.ErrnoError(a);
                if (!n.node_ops.link) throw new em.ErrnoError(34);
                return n.node_ops.link(n, o, e, t);
            },
            rename(e, r) {
                var t,
                    n,
                    o,
                    a = q.dirname(e),
                    i = q.dirname(r),
                    s = q.basename(e),
                    l = q.basename(r);
                if (
                    ((t = em.lookupPath(e, { parent: !0 }).node), (n = em.lookupPath(r, { parent: !0 }).node), !t || !n)
                )
                    throw new em.ErrnoError(44);
                if (t.mount !== n.mount) throw new em.ErrnoError(75);
                var u = em.lookupNode(t, s),
                    d = X.relative(e, i);
                if ("." !== d.charAt(0)) throw new em.ErrnoError(28);
                if ("." !== (d = X.relative(r, a)).charAt(0)) throw new em.ErrnoError(55);
                try {
                    o = em.lookupNode(n, l);
                } catch (e) {}
                if (u !== o) {
                    var c = em.isDir(u.mode),
                        h = em.mayDelete(t, s, c);
                    if (h || (h = o ? em.mayDelete(n, l, c) : em.mayCreate(n, l))) throw new em.ErrnoError(h);
                    if (!t.node_ops.rename) throw new em.ErrnoError(63);
                    if (em.isMountpoint(u) || (o && em.isMountpoint(o))) throw new em.ErrnoError(10);
                    if (n !== t && (h = em.nodePermissions(t, "w"))) throw new em.ErrnoError(h);
                    em.hashRemoveNode(u);
                    try {
                        (t.node_ops.rename(u, n, l), o && em.hashRemoveNode(o), (u.parent = n));
                    } catch (e) {
                        throw e;
                    } finally {
                        em.hashAddNode(u);
                    }
                }
            },
            rmdir(e) {
                var r = em.lookupPath(e, { parent: !0 }).node,
                    t = q.basename(e),
                    n = em.lookupNode(r, t),
                    o = em.mayDelete(r, t, !0);
                if (o) throw new em.ErrnoError(o);
                if (!r.node_ops.rmdir) throw new em.ErrnoError(63);
                if (em.isMountpoint(n)) throw new em.ErrnoError(10);
                (r.node_ops.rmdir(r, t), em.destroyNode(n));
            },
            readdir(e) {
                var r = em.lookupPath(e, { follow: !0 }).node;
                return em.checkOpExists(r.node_ops.readdir, 54)(r);
            },
            unlink(e) {
                var r = em.lookupPath(e, { parent: !0 }).node;
                if (!r) throw new em.ErrnoError(44);
                var t = q.basename(e),
                    n = em.lookupNode(r, t),
                    o = em.mayDelete(r, t, !1);
                if (o) throw new em.ErrnoError(o);
                if (!r.node_ops.unlink) throw new em.ErrnoError(63);
                if (em.isMountpoint(n)) throw new em.ErrnoError(10);
                (r.node_ops.unlink(r, t), em.destroyNode(n));
            },
            readlink(e) {
                var r = em.lookupPath(e).node;
                if (!r) throw new em.ErrnoError(44);
                if (!r.node_ops.readlink) throw new em.ErrnoError(28);
                return r.node_ops.readlink(r);
            },
            stat(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                var t = em.lookupPath(e, { follow: !r }).node;
                return em.checkOpExists(t.node_ops.getattr, 63)(t);
            },
            fstat(e) {
                var r = em.getStreamChecked(e),
                    t = r.node,
                    n = r.stream_ops.getattr,
                    o = n ? r : t;
                return ((n ??= t.node_ops.getattr), em.checkOpExists(n, 63), n(o));
            },
            lstat: (e) => em.stat(e, !0),
            doChmod(e, r, t) {
                let n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                em.doSetAttr(e, r, { mode: (4095 & t) | (-4096 & r.mode), ctime: Date.now(), dontFollow: n });
            },
            chmod(e, r) {
                let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                if ("string" == typeof e) {
                    var n;
                    n = em.lookupPath(e, { follow: !t }).node;
                } else n = e;
                em.doChmod(null, n, r, t);
            },
            lchmod(e, r) {
                em.chmod(e, r, !0);
            },
            fchmod(e, r) {
                var t = em.getStreamChecked(e);
                em.doChmod(t, t.node, r, !1);
            },
            doChown(e, r) {
                let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                em.doSetAttr(e, r, { timestamp: Date.now(), dontFollow: t });
            },
            chown(e, r, t) {
                let n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                if ("string" == typeof e) {
                    var o;
                    o = em.lookupPath(e, { follow: !n }).node;
                } else o = e;
                em.doChown(null, o, n);
            },
            lchown(e, r, t) {
                em.chown(e, r, t, !0);
            },
            fchown(e, r, t) {
                var n = em.getStreamChecked(e);
                em.doChown(n, n.node, !1);
            },
            doTruncate(e, r, t) {
                if (em.isDir(r.mode)) throw new em.ErrnoError(31);
                if (!em.isFile(r.mode)) throw new em.ErrnoError(28);
                var n = em.nodePermissions(r, "w");
                if (n) throw new em.ErrnoError(n);
                em.doSetAttr(e, r, { size: t, timestamp: Date.now() });
            },
            truncate(e, r) {
                if (r < 0) throw new em.ErrnoError(28);
                if ("string" == typeof e) {
                    var t;
                    t = em.lookupPath(e, { follow: !0 }).node;
                } else t = e;
                em.doTruncate(null, t, r);
            },
            ftruncate(e, r) {
                var t = em.getStreamChecked(e);
                if (r < 0 || (2097155 & t.flags) == 0) throw new em.ErrnoError(28);
                em.doTruncate(t, t.node, r);
            },
            utime(e, r, t) {
                let n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                var o = em.lookupPath(e, { follow: !n });
                em.doSetAttr(null, o.node, { atime: r, mtime: t, dontFollow: n });
            },
            open(e, r) {
                let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 438;
                if ("" === e) throw new em.ErrnoError(44);
                if (
                    ((t =
                        64 &
                        (r = ((e) => {
                            if ("string" != typeof e) return e;
                            var r = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[e];
                            if (void 0 === r) throw Error(`Unknown file open mode: ${e}`);
                            return r;
                        })(r))
                            ? (4095 & t) | 32768
                            : 0),
                    "object" == typeof e)
                )
                    n = e;
                else {
                    var n,
                        o = e.endsWith("/"),
                        a = em.lookupPath(e, { follow: !(131072 & r), noent_okay: !0 });
                    ((n = a.node), (e = a.path));
                }
                var i = !1;
                if (64 & r)
                    if (n) {
                        if (128 & r) throw new em.ErrnoError(20);
                    } else if (o) throw new em.ErrnoError(31);
                    else ((n = em.mknod(e, 511 | t, 0)), (i = !0));
                if (!n) throw new em.ErrnoError(44);
                if ((em.isChrdev(n.mode) && (r &= -513), 65536 & r && !em.isDir(n.mode))) throw new em.ErrnoError(54);
                if (!i) {
                    var s = em.mayOpen(n, r);
                    if (s) throw new em.ErrnoError(s);
                }
                (512 & r && !i && em.truncate(n, 0), (r &= -131713));
                var l = em.createStream({
                    node: n,
                    path: em.getPath(n),
                    flags: r,
                    seekable: !0,
                    position: 0,
                    stream_ops: n.stream_ops,
                    ungotten: [],
                    error: !1,
                });
                return (l.stream_ops.open && l.stream_ops.open(l), i && em.chmod(n, 511 & t), l);
            },
            close(e) {
                if (em.isClosed(e)) throw new em.ErrnoError(8);
                (e.getdents && (e.getdents = null), e.node?.notifyListeners(32));
                try {
                    e.stream_ops.close && e.stream_ops.close(e);
                } catch (e) {
                    throw e;
                } finally {
                    em.closeStream(e.fd);
                }
                e.fd = null;
            },
            isClosed: (e) => null === e.fd,
            llseek(e, r, t) {
                if (em.isClosed(e)) throw new em.ErrnoError(8);
                if (!e.seekable || !e.stream_ops.llseek) throw new em.ErrnoError(70);
                if (0 != t && 1 != t && 2 != t) throw new em.ErrnoError(28);
                return ((e.position = e.stream_ops.llseek(e, r, t)), (e.ungotten = []), e.position);
            },
            read(e, r, t, n, o) {
                if (n < 0 || o < 0) throw new em.ErrnoError(28);
                if (em.isClosed(e) || (2097155 & e.flags) == 1) throw new em.ErrnoError(8);
                if (em.isDir(e.node.mode)) throw new em.ErrnoError(31);
                if (!e.stream_ops.read) throw new em.ErrnoError(28);
                var a = void 0 !== o;
                if (a) {
                    if (!e.seekable) throw new em.ErrnoError(70);
                } else o = e.position;
                var i = e.stream_ops.read(e, r, t, n, o);
                return (a || (e.position += i), i);
            },
            write(e, r, t, n, o, a) {
                if (n < 0 || o < 0) throw new em.ErrnoError(28);
                if (em.isClosed(e) || (2097155 & e.flags) == 0) throw new em.ErrnoError(8);
                if (em.isDir(e.node.mode)) throw new em.ErrnoError(31);
                if (!e.stream_ops.write) throw new em.ErrnoError(28);
                e.seekable && 1024 & e.flags && em.llseek(e, 0, 2);
                var i = void 0 !== o;
                if (i) {
                    if (!e.seekable) throw new em.ErrnoError(70);
                } else o = e.position;
                var s = e.stream_ops.write(e, r, t, n, o, a);
                return (i || (e.position += s), s);
            },
            mmap(e, r, t, n, o) {
                if ((2 & n && !(2 & o) && (2097155 & e.flags) != 2) || (2097155 & e.flags) == 1)
                    throw new em.ErrnoError(2);
                if (!e.stream_ops.mmap) throw new em.ErrnoError(43);
                if (!r) throw new em.ErrnoError(28);
                return e.stream_ops.mmap(e, r, t, n, o);
            },
            msync: (e, r, t, n, o) => (e.stream_ops.msync ? e.stream_ops.msync(e, r, t, n, o) : 0),
            ioctl(e, r, t) {
                if (!e.stream_ops.ioctl) throw new em.ErrnoError(59);
                return e.stream_ops.ioctl(e, r, t);
            },
            readFile(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                ((r.flags ??= 0),
                    (r.encoding ??= "binary"),
                    "utf8" !== r.encoding && "binary" !== r.encoding && U(`Invalid encoding type "${r.encoding}"`));
                var t = em.open(e, r.flags),
                    n = em.stat(e).size,
                    o = new Uint8Array(n);
                return (em.read(t, o, 0, n, 0), "utf8" === r.encoding && (o = Z(o)), em.close(t), o);
            },
            writeFile(e, r) {
                let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                t.flags ??= 577;
                var n = em.open(e, t.flags, t.mode);
                ((r = ei(r)), em.write(n, r, 0, r.byteLength, void 0, t.canOwn), em.close(n));
            },
            cwd: () => em.currentPath,
            chdir(e) {
                var r = em.lookupPath(e, { follow: !0 });
                if (null === r.node) throw new em.ErrnoError(44);
                if (!em.isDir(r.node.mode)) throw new em.ErrnoError(54);
                var t = em.nodePermissions(r.node, "x");
                if (t) throw new em.ErrnoError(t);
                em.currentPath = r.path;
            },
            createDefaultDirectories() {
                (em.mkdir("/tmp"), em.mkdir("/home"), em.mkdir("/home/web_user"));
            },
            createDefaultDevices() {
                (em.mkdir("/dev"),
                    em.registerDevice(em.makedev(1, 3), {
                        read: () => 0,
                        write: (e, r, t, n, o) => n,
                        llseek: () => 0,
                    }),
                    em.mkdev("/dev/null", em.makedev(1, 3)),
                    et.register(em.makedev(5, 0), et.default_tty_ops),
                    et.register(em.makedev(6, 0), et.default_tty1_ops),
                    em.mkdev("/dev/tty", em.makedev(5, 0)),
                    em.mkdev("/dev/tty1", em.makedev(6, 0)));
                var e = new Uint8Array(1024),
                    r = 0,
                    t = () => (r || (G(e), (r = e.byteLength)), e[--r]);
                (em.createDevice("/dev", "random", t),
                    em.createDevice("/dev", "urandom", t),
                    em.mkdir("/dev/shm"),
                    em.mkdir("/dev/shm/tmp"));
            },
            createSpecialDirectories() {
                em.mkdir("/proc");
                var e = em.mkdir("/proc/self");
                (em.mkdir("/proc/self/fd"),
                    em.mount(
                        {
                            mount() {
                                var r = em.createNode(e, "fd", 16895, 73);
                                return (
                                    (r.stream_ops = { llseek: ea.stream_ops.llseek }),
                                    (r.node_ops = {
                                        lookup(e, r) {
                                            var t = +r,
                                                n = em.getStreamChecked(t),
                                                o = {
                                                    parent: null,
                                                    mount: { mountpoint: "fake" },
                                                    node_ops: { readlink: () => n.path },
                                                    id: t + 1,
                                                };
                                            return ((o.parent = o), o);
                                        },
                                        readdir: () =>
                                            Array.from(em.streams.entries())
                                                .filter((e) => {
                                                    let [r, t] = e;
                                                    return t;
                                                })
                                                .map((e) => {
                                                    let [r, t] = e;
                                                    return r.toString();
                                                }),
                                    }),
                                    r
                                );
                            },
                        },
                        {},
                        "/proc/self/fd",
                    ));
            },
            createStandardStreams(e, r, t) {
                (e ? em.createDevice("/dev", "stdin", e) : em.symlink("/dev/tty", "/dev/stdin"),
                    r ? em.createDevice("/dev", "stdout", null, r) : em.symlink("/dev/tty", "/dev/stdout"),
                    t ? em.createDevice("/dev", "stderr", null, t) : em.symlink("/dev/tty1", "/dev/stderr"),
                    em.open("/dev/stdin", 0),
                    em.open("/dev/stdout", 1),
                    em.open("/dev/stderr", 1));
            },
            staticInit() {
                ((em.nameTable.length = 4096),
                    em.mount(ea, {}, "/"),
                    em.createDefaultDirectories(),
                    em.createDefaultDevices(),
                    em.createSpecialDirectories(),
                    (em.filesystems = { MEMFS: ea }));
            },
            init(e, r, t) {
                ((em.initialized = !0),
                    (e ??= n.stdin),
                    (r ??= n.stdout),
                    (t ??= n.stderr),
                    em.createStandardStreams(e, r, t));
            },
            quit() {
                for (var e of ((em.initialized = !1), em.streams)) e && em.close(e);
            },
            analyzePath(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                try {
                    var t = em.lookupPath(e, { follow: !r });
                    e = t.path;
                } catch (e) {}
                var n = {
                    isRoot: !1,
                    exists: !1,
                    error: 0,
                    name: null,
                    path: null,
                    object: null,
                    parentExists: !1,
                    parentPath: null,
                    parentObject: null,
                };
                try {
                    var t = em.lookupPath(e, { parent: !0 });
                    ((n.parentExists = !0),
                        (n.parentPath = t.path),
                        (n.parentObject = t.node),
                        (n.name = q.basename(e)),
                        (t = em.lookupPath(e, { follow: !r })),
                        (n.exists = !0),
                        (n.path = t.path),
                        (n.object = t.node),
                        (n.name = t.node.name),
                        (n.isRoot = "/" === t.path));
                } catch (e) {
                    n.error = e.errno;
                }
                return n;
            },
            createPath(e, r, t, n) {
                e = "string" == typeof e ? e : em.getPath(e);
                for (var o = r.split("/").reverse(); o.length;) {
                    var a = o.pop();
                    if (a) {
                        var i = q.join2(e, a);
                        try {
                            em.mkdir(i);
                        } catch (e) {
                            if (20 != e.errno) throw e;
                        }
                        e = i;
                    }
                }
                return i;
            },
            createFile(e, r, t, n, o) {
                var a = q.join2("string" == typeof e ? e : em.getPath(e), r),
                    i = es(n, o);
                return em.create(a, i);
            },
            createDataFile(e, r, t, n, o, a) {
                var i = r;
                e && ((e = "string" == typeof e ? e : em.getPath(e)), (i = r ? q.join2(e, r) : e));
                var s = es(n, o),
                    l = em.create(i, s);
                if (t) {
                    ((t = ei(t)), em.chmod(l, 146 | s));
                    var u = em.open(l, 577);
                    (em.write(u, t, 0, t.length, 0, a), em.close(u), em.chmod(l, s));
                }
            },
            createDevice(e, r, t, n) {
                var o = q.join2("string" == typeof e ? e : em.getPath(e), r),
                    a = es(!!t, !!n);
                em.createDevice.major ??= 64;
                var i = em.makedev(em.createDevice.major++, 0);
                return (
                    em.registerDevice(i, {
                        open(e) {
                            e.seekable = !1;
                        },
                        close(e) {
                            n?.buffer?.length && n(10);
                        },
                        read(e, r, n, o, a) {
                            for (var i, s = 0, l = 0; l < o; l++) {
                                try {
                                    i = t();
                                } catch (e) {
                                    throw new em.ErrnoError(29);
                                }
                                if (void 0 === i && !s) throw new em.ErrnoError(6);
                                if (null == i) break;
                                (s++, (r[n + l] = i));
                            }
                            return (s && (e.node.atime = Date.now()), s);
                        },
                        write(e, r, t, o, a) {
                            for (var i = 0; i < o; i++)
                                try {
                                    n(r[t + i]);
                                } catch (e) {
                                    throw new em.ErrnoError(29);
                                }
                            return (o && (e.node.mtime = e.node.ctime = Date.now()), i);
                        },
                    }),
                    em.mkdev(o, a, i)
                );
            },
            forceLoadFile(e) {
                if (e.isDevice || e.isFolder || e.link || e.contents) return !0;
                if (globalThis.XMLHttpRequest)
                    U(
                        "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                    );
                else
                    try {
                        e.contents = a(e.url);
                    } catch (e) {
                        throw new em.ErrnoError(29);
                    }
            },
            createLazyFile(e, r, t, n, o) {
                if (globalThis.XMLHttpRequest) {
                    U(
                        "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                    );
                    var a = {
                        isDevice: !1,
                        contents: new (class {
                            lengthKnown = !1;
                            chunks = [];
                            get(e) {
                                if (!(e > this.length - 1) && !(e < 0)) {
                                    var r = e % this.chunkSize,
                                        t = (e / this.chunkSize) | 0;
                                    return this.getter(t)[r];
                                }
                            }
                            setDataGetter(e) {
                                this.getter = e;
                            }
                            cacheLength() {
                                var e,
                                    r = new XMLHttpRequest();
                                (r.open("HEAD", t, !1),
                                    r.send(null),
                                    (r.status >= 200 && r.status < 300) ||
                                        304 === r.status ||
                                        U(`Couldn't load ${t}. Status: ${r.status}`));
                                var n = Number(r.getResponseHeader("Content-length")),
                                    o = (e = r.getResponseHeader("Accept-Ranges")) && "bytes" === e,
                                    a = (e = r.getResponseHeader("Content-Encoding")) && "gzip" === e,
                                    i = 1048576;
                                o || (i = n);
                                var s = this;
                                (s.setDataGetter((e) => {
                                    var r,
                                        o,
                                        a = e * i,
                                        l = (e + 1) * i - 1;
                                    return (
                                        (l = Math.min(l, n - 1)),
                                        void 0 === s.chunks[e] &&
                                            (s.chunks[e] =
                                                (a > (r = l) && U(`invalid range (${a}, ${r}) or no bytes requested!`),
                                                r > n - 1 && U(`only ${n} bytes available! programmer error!`),
                                                ((o = new XMLHttpRequest()).open("GET", t, !1),
                                                n !== i && o.setRequestHeader("Range", `bytes=${a}-${r}`),
                                                (o.responseType = "arraybuffer"),
                                                o.overrideMimeType &&
                                                    o.overrideMimeType("text/plain; charset=x-user-defined"),
                                                o.send(null),
                                                (o.status >= 200 && o.status < 300) ||
                                                    304 === o.status ||
                                                    U(`Couldn't load ${t}. Status: ${o.status}`),
                                                void 0 !== o.response)
                                                    ? new Uint8Array(o.response || [])
                                                    : er(o.responseText ?? "", !0))),
                                        void 0 === s.chunks[e] && U("doXHR failed!"),
                                        s.chunks[e]
                                    );
                                }),
                                    (a || !n) &&
                                        ((i = n = 1),
                                        (i = n = this.getter(0).length),
                                        N(
                                            "LazyFiles on gzip forces download of the whole file when length is accessed",
                                        )),
                                    (this._length = n),
                                    (this._chunkSize = i),
                                    (this.lengthKnown = !0));
                            }
                            get length() {
                                return (this.lengthKnown || this.cacheLength(), this._length);
                            }
                            get chunkSize() {
                                return (this.lengthKnown || this.cacheLength(), this._chunkSize);
                            }
                        })(),
                    };
                } else var a = { isDevice: !1, url: t };
                var i = em.createFile(e, r, a, n, o);
                (a.contents ? (i.contents = a.contents) : a.url && ((i.contents = null), (i.url = a.url)),
                    Object.defineProperties(i, {
                        usedBytes: {
                            get: function () {
                                return this.contents.length;
                            },
                        },
                    }));
                var s = {};
                for (let [e, r] of Object.entries(i.stream_ops))
                    s[e] = function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return (em.forceLoadFile(i), r(...t));
                    };
                function u(e, r, t, n, o) {
                    var a = e.node.contents;
                    if (o >= a.length) return 0;
                    var i = Math.min(a.length - o, n);
                    if (a.slice) for (var s = 0; s < i; s++) r[t + s] = a[o + s];
                    else for (var s = 0; s < i; s++) r[t + s] = a.get(o + s);
                    return i;
                }
                return (
                    (s.read = (e, r, t, n, o) => (em.forceLoadFile(i), u(e, r, t, n, o))),
                    (s.mmap = (e, r, t, n, o) => {
                        em.forceLoadFile(i);
                        var a = eo(r);
                        if (!a) throw new em.ErrnoError(48);
                        return (u(e, l, a, r, t), { ptr: a, allocated: !0 });
                    }),
                    (i.stream_ops = s),
                    i
                );
            },
        },
        ep = (e, r, t) => (e ? Z(d, e, r, t) : ""),
        ev = {
            currentUmask: 18,
            calculateAt(e, r) {
                let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                if (q.isAbs(r)) return r;
                if (-100 === e) n = em.cwd();
                else {
                    var n;
                    n = ev.getStreamFromFD(e).path;
                }
                if (0 == r.length) {
                    if (!t) throw new em.ErrnoError(44);
                    return n;
                }
                return n + "/" + r;
            },
            writeStat(e, r) {
                ((c[e >> 2] = r.dev),
                    (c[(e + 4) >> 2] = r.mode),
                    (c[(e + 8) >> 2] = r.nlink),
                    (c[(e + 12) >> 2] = r.uid),
                    (c[(e + 16) >> 2] = r.gid),
                    (c[(e + 20) >> 2] = r.rdev),
                    (h[(e + 24) >> 3] = BigInt(r.size)),
                    (u[(e + 32) >> 2] = 4096),
                    (u[(e + 36) >> 2] = r.blocks));
                var t = r.atimeMs ?? r.atime.getTime(),
                    n = r.mtimeMs ?? r.mtime.getTime(),
                    o = r.ctimeMs ?? r.ctime.getTime();
                return (
                    (h[(e + 40) >> 3] = BigInt(Math.floor(t / 1e3))),
                    (c[(e + 48) >> 2] = Math.floor((t % 1e3) * 1e6)),
                    (h[(e + 56) >> 3] = BigInt(Math.floor(n / 1e3))),
                    (c[(e + 64) >> 2] = Math.floor((n % 1e3) * 1e6)),
                    (h[(e + 72) >> 3] = BigInt(Math.floor(o / 1e3))),
                    (c[(e + 80) >> 2] = Math.floor((o % 1e3) * 1e6)),
                    (h[(e + 88) >> 3] = BigInt(r.ino)),
                    0
                );
            },
            writeStatFs(e, r) {
                ((c[(e + 4) >> 2] = r.bsize),
                    (c[(e + 60) >> 2] = r.bsize),
                    (h[(e + 8) >> 3] = BigInt(r.blocks)),
                    (h[(e + 16) >> 3] = BigInt(r.bfree)),
                    (h[(e + 24) >> 3] = BigInt(r.bavail)),
                    (h[(e + 32) >> 3] = BigInt(r.files)),
                    (h[(e + 40) >> 3] = BigInt(r.ffree)),
                    (c[(e + 48) >> 2] = r.fsid),
                    (c[(e + 64) >> 2] = r.flags),
                    (c[(e + 56) >> 2] = r.namelen));
            },
            doMsync(e, r, t, n, o) {
                if (!em.isFile(r.node.mode)) throw new em.ErrnoError(43);
                if (2 & n) return 0;
                var a = d.subarray(e, e + t);
                em.msync(r, a, o, t, n);
            },
            getStreamFromFD: (e) => em.getStreamChecked(e),
            varargs: void 0,
            getStr: (e) => ep(e),
        },
        eg = (e, r, t) => ee(e, d, r, t),
        ew = (e) => {
            for (var r = ""; ;) {
                var t = d[e++];
                if (!t) return r;
                r += String.fromCharCode(t);
            }
        },
        ey = {},
        eE = {},
        eb = {};
    class ek extends Error {
        constructor(e) {
            (super(e), (this.name = "BindingError"));
        }
    }
    var e$ = (e) => {
        throw new ek(e);
    };
    function e_(e, r) {
        let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return (function (e, r) {
            let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            var n = r.name;
            if ((e || e$(`type "${n}" must have a positive integer typeid pointer`), eE.hasOwnProperty(e)))
                if (t.ignoreDuplicateRegistrations) return;
                else e$(`Cannot register type '${n}' twice`);
            if (((eE[e] = r), delete eb[e], ey.hasOwnProperty(e))) {
                var o = ey[e];
                (delete ey[e], o.forEach((e) => e()));
            }
        })(e, r, t);
    }
    var eT = (e, r, t) => {
            switch (r) {
                case 1:
                    return t ? (e) => l[e] : (e) => d[e];
                case 2:
                    return t ? (e) => f[e >> 1] : (e) => m[e >> 1];
                case 4:
                    return t ? (e) => u[e >> 2] : (e) => c[e >> 2];
                case 8:
                    return t ? (e) => h[e >> 3] : (e) => p[e >> 3];
                default:
                    throw TypeError(`invalid integer width (${r}): ${e}`);
            }
        },
        eP = (e) => {
            e$(e.$$.ptrType.registeredClass.name + " instance already deleted");
        },
        eC = !1,
        eS = (e) => {},
        eD = (e) => {
            ((e.count.value -= 1),
                0 === e.count.value &&
                    (e.smartPtr
                        ? e.smartPtrType.rawDestructor(e.smartPtr)
                        : e.ptrType.registeredClass.rawDestructor(e.ptr)));
        },
        eF = (e) =>
            globalThis.FinalizationRegistry
                ? ((eC = new FinalizationRegistry((e) => {
                      eD(e.$$);
                  })),
                  (eF = (e) => {
                      var r = e.$$;
                      return (r.smartPtr && eC.register(e, { $$: r }, e), e);
                  }),
                  (eS = (e) => eC.unregister(e)),
                  eF(e))
                : ((eF = (e) => e), e),
        eA = [],
        eM = () => {
            for (; eA.length;) {
                var e = eA.pop();
                ((e.$$.deleteScheduled = !1), e.delete());
            }
        };
    function ex() {}
    var eO = (e, r) => Object.defineProperty(r, "name", { value: e }),
        eW = {},
        eN = (e, r, t) => {
            if (void 0 === e[r].overloadTable) {
                var n = e[r];
                ((e[r] = function () {
                    for (var n = arguments.length, o = Array(n), a = 0; a < n; a++) o[a] = arguments[a];
                    return (
                        e[r].overloadTable.hasOwnProperty(o.length) ||
                            e$(
                                `Function '${t}' called with an invalid number of arguments (${o.length}) - expects one of (${e[r].overloadTable})!`,
                            ),
                        e[r].overloadTable[o.length].apply(this, o)
                    );
                }),
                    (e[r].overloadTable = []),
                    (e[r].overloadTable[n.argCount] = n));
            }
        },
        eR = (e, r, t) => {
            n.hasOwnProperty(e)
                ? ((void 0 === t || (void 0 !== n[e].overloadTable && void 0 !== n[e].overloadTable[t])) &&
                      e$(`Cannot register public name '${e}' twice`),
                  eN(n, e, e),
                  n[e].overloadTable.hasOwnProperty(t) &&
                      e$(`Cannot register multiple overloads of a function with the same number of arguments (${t})!`),
                  (n[e].overloadTable[t] = r))
                : ((n[e] = r), (n[e].argCount = t));
        };
    function ej(e, r, t, n, o, a, i, s) {
        ((this.name = e),
            (this.constructor = r),
            (this.instancePrototype = t),
            (this.rawDestructor = n),
            (this.baseClass = o),
            (this.getActualType = a),
            (this.upcast = i),
            (this.downcast = s),
            (this.pureVirtualFunctions = []));
    }
    var ez = (e, r, t) => {
            for (; r !== t;)
                (r.upcast || e$(`Expected null or instance of ${t.name}, got an instance of ${r.name}`),
                    (e = r.upcast(e)),
                    (r = r.baseClass));
            return e;
        },
        eB = (e) => {
            if (null === e) return "null";
            var r = typeof e;
            return "object" === r || "array" === r || "function" === r ? e.toString() : "" + e;
        };
    function eU(e, r) {
        if (null === r) return (this.isReference && e$(`null is not a valid ${this.name}`), 0);
        (r.$$ || e$(`Cannot pass "${eB(r)}" as a ${this.name}`),
            r.$$.ptr || e$(`Cannot pass deleted object as a pointer of type ${this.name}`));
        var t = r.$$.ptrType.registeredClass;
        return ez(r.$$.ptr, t, this.registeredClass);
    }
    function eI(e, r) {
        if (null === r)
            return (this.isReference && e$(`null is not a valid ${this.name}`), this.isSmartPointer)
                ? ((t = this.rawConstructor()), null !== e && e.push(this.rawDestructor, t), t)
                : 0;
        ((r && r.$$) || e$(`Cannot pass "${eB(r)}" as a ${this.name}`),
            r.$$.ptr || e$(`Cannot pass deleted object as a pointer of type ${this.name}`),
            !this.isConst &&
                r.$$.ptrType.isConst &&
                e$(
                    `Cannot convert argument of type ${r.$$.smartPtrType ? r.$$.smartPtrType.name : r.$$.ptrType.name} to parameter type ${this.name}`,
                ));
        var t,
            n = r.$$.ptrType.registeredClass;
        if (((t = ez(r.$$.ptr, n, this.registeredClass)), this.isSmartPointer))
            switch (
                (void 0 === r.$$.smartPtr && e$("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy)
            ) {
                case 0:
                    r.$$.smartPtrType === this
                        ? (t = r.$$.smartPtr)
                        : e$(
                              `Cannot convert argument of type ${r.$$.smartPtrType ? r.$$.smartPtrType.name : r.$$.ptrType.name} to parameter type ${this.name}`,
                          );
                    break;
                case 1:
                    t = r.$$.smartPtr;
                    break;
                case 2:
                    if (r.$$.smartPtrType === this) t = r.$$.smartPtr;
                    else {
                        var o = r.clone();
                        ((t = this.rawShare(
                            t,
                            ri.toHandle(() => o.delete()),
                        )),
                            null !== e && e.push(this.rawDestructor, t));
                    }
                    break;
                default:
                    e$("Unsupported sharing policy");
            }
        return t;
    }
    function eV(e, r) {
        if (null === r) return (this.isReference && e$(`null is not a valid ${this.name}`), 0);
        (r.$$ || e$(`Cannot pass "${eB(r)}" as a ${this.name}`),
            r.$$.ptr || e$(`Cannot pass deleted object as a pointer of type ${this.name}`),
            r.$$.ptrType.isConst &&
                e$(`Cannot convert argument of type ${r.$$.ptrType.name} to parameter type ${this.name}`));
        var t = r.$$.ptrType.registeredClass;
        return ez(r.$$.ptr, t, this.registeredClass);
    }
    function eL(e) {
        return this.fromWireType(c[e >> 2]);
    }
    var eH = (e, r, t) => {
            if (r === t) return e;
            if (void 0 === t.baseClass) return null;
            var n = eH(e, r, t.baseClass);
            return null === n ? null : t.downcast(n);
        },
        eq = {};
    class eG extends Error {
        constructor(e) {
            (super(e), (this.name = "InternalError"));
        }
    }
    var eX = (e) => {
            throw new eG(e);
        },
        eK = (e, r) => (
            (r.ptrType && r.ptr) || eX("makeClassHandle requires ptr and ptrType"),
            !!r.smartPtrType != !!r.smartPtr && eX("Both smartPtrType and smartPtr must be specified"),
            (r.count = { value: 1 }),
            eF(Object.create(e, { $$: { value: r, writable: !0 } }))
        );
    function eY(e, r, t, n, o, a, i, s, l, u, d) {
        ((this.name = e),
            (this.registeredClass = r),
            (this.isReference = t),
            (this.isConst = n),
            (this.isSmartPointer = o),
            (this.pointeeType = a),
            (this.sharingPolicy = i),
            (this.rawGetPointee = s),
            (this.rawConstructor = l),
            (this.rawShare = u),
            (this.rawDestructor = d),
            o || void 0 !== r.baseClass
                ? (this.toWireType = eI)
                : (n ? (this.toWireType = eU) : (this.toWireType = eV), (this.destructorFunction = null)));
    }
    var eZ = (e, r, t) => {
            (n.hasOwnProperty(e) || eX("Replacing nonexistent public symbol"),
                void 0 !== n[e].overloadTable && void 0 !== t
                    ? (n[e].overloadTable[t] = r)
                    : ((n[e] = r), (n[e].argCount = t)));
        },
        eJ = [],
        eQ = function (e, r) {
            (arguments.length > 2 && void 0 !== arguments[2] && arguments[2], (e = ew(e)));
            var t,
                n = ((t = eJ[r]) || (eJ[r] = t = A.get(r)), t);
            return ("function" != typeof n && e$(`unknown function pointer with signature ${e}: ${r}`), n);
        };
    class e0 extends Error {}
    var e1 = (e) => {
            var r = y(e),
                t = ew(r);
            return (b(r), t);
        },
        e2 = (e, r) => {
            var t = [],
                n = {};
            throw (
                r.forEach(function e(r) {
                    if (!n[r] && !eE[r]) {
                        if (eb[r]) return void eb[r].forEach(e);
                        (t.push(r), (n[r] = !0));
                    }
                }),
                new e0(`${e}: ` + t.map(e1).join([", "]))
            );
        },
        e4 = (e, r, t) => {
            function n(r) {
                var n = t(r);
                n.length !== e.length && eX("Mismatched type converter count");
                for (var o = 0; o < e.length; ++o) e_(e[o], n[o]);
            }
            e.forEach((e) => (eb[e] = r));
            var o = Array(r.length),
                a = [],
                i = 0;
            for (let [e, t] of r.entries())
                eE.hasOwnProperty(t)
                    ? (o[e] = eE[t])
                    : (a.push(t),
                      ey.hasOwnProperty(t) || (ey[t] = []),
                      ey[t].push(() => {
                          ((o[e] = eE[t]), ++i === a.length && n(o));
                      }));
            0 === a.length && n(o);
        },
        e3 = (e, r) => {
            for (var t = [], n = 0; n < e; n++) t.push(c[(r + 4 * n) >> 2]);
            return t;
        },
        e6 = (e) => {
            for (; e.length;) {
                var r = e.pop();
                e.pop()(r);
            }
        };
    function e5(e) {
        for (var r = 1; r < e.length; ++r) if (null !== e[r] && void 0 === e[r].destructorFunction) return !0;
        return !1;
    }
    function e8(e) {
        for (var r = 1; r < e.length; ++r) if (null !== e[r] && e[r].argStackAlloc) return !0;
        return !1;
    }
    var e9 = () => P(),
        e7 = (e) => _(e);
    function re(e, r, t, n, o, a) {
        var i = r.length;
        i < 2 && e$("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
        var s = null !== r[1] && null !== t,
            l = e5(r),
            u = e8(r),
            d = u && !a && !l;
        u && !d && (l = !0);
        var c = !r[0].isVoid,
            h = r[0],
            f = r[1],
            m = [e, e$, n, o, e6, h.fromWireType.bind(h), f?.toWireType.bind(f)];
        d && m.push(e9, e7);
        for (var p = 2; p < i; ++p) {
            var v = r[p];
            m.push(v.toWireType.bind(v));
        }
        if (!l)
            for (var p = s ? 1 : 2; p < r.length; ++p)
                null !== r[p].destructorFunction && m.push(r[p].destructorFunction);
        return eO(
            e,
            (function (e, r, t, n) {
                var o = e5(e),
                    a = e8(e),
                    i = a && !n && !o;
                a && !i && (o = !0);
                var s = e.length - 2,
                    l = [],
                    u = ["fn"];
                r && u.push("thisWired");
                for (var d = 0; d < s; ++d) (l.push(`arg${d}`), u.push(`arg${d}Wired`));
                ((l = l.join()), (u = u.join()));
                var c = `return function (${l}) {
`;
                (o && (c += "var destructors = [];\n"), i && (c += "var sp = stackSave();\ntry {\n"));
                var h = o ? "destructors" : "null",
                    f = [
                        "humanName",
                        "throwBindingError",
                        "invoker",
                        "fn",
                        "runDestructors",
                        "fromRetWire",
                        "toClassParamWire",
                    ];
                (i && f.push("stackSave", "stackRestore"),
                    r &&
                        (c += `var thisWired = toClassParamWire(${h}, this);
`));
                for (var d = 0; d < s; ++d) {
                    var m = `toArg${d}Wire`;
                    ((c += `var arg${d}Wired = ${m}(${h}, arg${d});
`),
                        f.push(m));
                }
                if (
                    ((c +=
                        (t || n ? "var rv = " : "") +
                        `invoker(${u});
`),
                    i && (c += "} finally {\nstackRestore(sp);\n}\n"),
                    o)
                )
                    c += "runDestructors(destructors);\n";
                else
                    for (var d = r ? 1 : 2; d < e.length; ++d) {
                        var p = 1 === d ? "thisWired" : `arg${d - 2}Wired`;
                        null !== e[d].destructorFunction &&
                            ((c += `${p}_dtor(${p});
`),
                            f.push(`${p}_dtor`));
                    }
                return (t && (c += "var ret = fromRetWire(rv);\nreturn ret;\n"), Function(f, (c += "}\n")));
            })(
                r,
                s,
                c,
                a,
            )(...m),
        );
    }
    var rr = (e) => {
            let r = (e = e.trim()).indexOf("(");
            return -1 === r ? e : e.slice(0, r);
        },
        rt = [],
        rn = [0, 1, , 1, null, 1, !0, 1, !1, 1],
        ro = [],
        ra = (e) => {
            if (e > 9 && 0 == --rn[e + 1]) {
                var r = rn[e];
                rn[e] = void 0;
                var t = ro[e];
                (t && ((ro[e] = void 0), t(r)), rt.push(e));
            }
        },
        ri = {
            toValue: (e) => (e || e$(`Cannot use deleted val. handle = ${e}`), rn[e]),
            toHandle: (e) => {
                switch (e) {
                    case void 0:
                        return 2;
                    case null:
                        return 4;
                    case !0:
                        return 6;
                    case !1:
                        return 8;
                    default: {
                        let r = rt.pop() || rn.length;
                        return ((rn[r] = e), (rn[r + 1] = 1), r);
                    }
                }
            },
        },
        rs = {
            name: "emscripten::val",
            fromWireType: (e) => {
                var r = ri.toValue(e);
                return (ra(e), r);
            },
            toWireType: (e, r) => ri.toHandle(r),
            readValueFromPointer: eL,
            destructorFunction: null,
        },
        rl = (e) => e_(e, rs),
        ru = (e, r, t) => {
            switch (r) {
                case 1:
                    return t
                        ? function (e) {
                              return this.fromWireType(l[e]);
                          }
                        : function (e) {
                              return this.fromWireType(d[e]);
                          };
                case 2:
                    return t
                        ? function (e) {
                              return this.fromWireType(f[e >> 1]);
                          }
                        : function (e) {
                              return this.fromWireType(m[e >> 1]);
                          };
                case 4:
                    return t
                        ? function (e) {
                              return this.fromWireType(u[e >> 2]);
                          }
                        : function (e) {
                              return this.fromWireType(c[e >> 2]);
                          };
                default:
                    throw TypeError(`invalid integer width (${r}): ${e}`);
            }
        },
        rd = (e, r) => {
            var t = eE[e];
            return (void 0 === t && e$(`${r} has unknown type ${e1(e)}`), t);
        },
        rc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0,
        rh = (e, r, t) => {
            var n = e >> 1,
                o = Y(m, n, r / 2, t);
            if (o - n > 16 && rc) return rc.decode(m.subarray(n, o));
            for (var a = "", i = n; i < o; ++i) a += String.fromCharCode(m[i]);
            return a;
        },
        rf = function (e, r) {
            let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0x7fffffff;
            if (t < 2) return 0;
            for (var n = r, o = (t -= 2) < 2 * e.length ? t / 2 : e.length, a = 0; a < o; ++a) {
                var i = e.charCodeAt(a);
                ((f[r >> 1] = i), (r += 2));
            }
            return ((f[r >> 1] = 0), r - n);
        },
        rm = (e) => 2 * e.length,
        rp = (e, r, t) => {
            for (var n = "", o = e >> 2, a = 0; !(a >= r / 4); a++) {
                var i = c[o + a];
                if (!i && !t) break;
                n += String.fromCodePoint(i);
            }
            return n;
        },
        rv = function (e, r) {
            let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0x7fffffff;
            if (t < 4) return 0;
            for (var n = r, o = n + t - 4, a = 0; a < e.length; ++a) {
                var i = e.codePointAt(a);
                if ((i > 65535 && a++, (u[r >> 2] = i), (r += 4) + 4 > o)) break;
            }
            return ((u[r >> 2] = 0), r - n);
        },
        rg = (e) => {
            for (var r = 0, t = 0; t < e.length; ++t) (e.codePointAt(t) > 65535 && t++, (r += 4));
            return r;
        },
        rw = [],
        ry = (e, r, t) => {
            var n = [],
                o = e(n, t);
            return (n.length && (c[r >> 2] = ri.toHandle(n)), o);
        },
        rE = {},
        rb = (e) => {
            var r = rE[e];
            return void 0 === r ? ew(e) : r;
        },
        rk = (e) => (e < -0x20000000000000 || e > 0x20000000000000 ? 0 / 0 : Number(e)),
        r$ = () => Date.now(),
        r_ = (e) => {
            var r = F.buffer.byteLength;
            try {
                return (F.grow(((e - r + 65535) / 65536) | 0), B(), 1);
            } catch (e) {}
        },
        rT = {},
        rP = () => {
            if (!rP.strings) {
                var e = {
                    USER: "web_user",
                    LOGNAME: "web_user",
                    PATH: "/",
                    PWD: "/",
                    HOME: "/home/web_user",
                    LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
                    _: O,
                };
                for (var r in rT) void 0 === rT[r] ? delete e[r] : (e[r] = rT[r]);
                var t = [];
                for (var r in e) t.push(`${r}=${e[r]}`);
                rP.strings = t;
            }
            return rP.strings;
        };
    ((em.createPreloadedFile = (e, r, t, n, o, a, i, s, l, u) => {
        ef(e, r, t, n, o, s, l, u).then(a).catch(i);
    }),
        (em.preloadFile = ef),
        em.staticInit(),
        Object.assign((e = ex.prototype), {
            isAliasOf(e) {
                if (!(this instanceof ex) || !(e instanceof ex)) return !1;
                var r = this.$$.ptrType.registeredClass,
                    t = this.$$.ptr;
                e.$$ = e.$$;
                for (var n = e.$$.ptrType.registeredClass, o = e.$$.ptr; r.baseClass;)
                    ((t = r.upcast(t)), (r = r.baseClass));
                for (; n.baseClass;) ((o = n.upcast(o)), (n = n.baseClass));
                return r === n && t === o;
            },
            clone() {
                if ((this.$$.ptr || eP(this), this.$$.preservePointerOnDelete))
                    return ((this.$$.count.value += 1), this);
                {
                    let r;
                    var e = eF(
                        Object.create(Object.getPrototypeOf(this), {
                            $$: {
                                value: {
                                    count: (r = this.$$).count,
                                    deleteScheduled: r.deleteScheduled,
                                    preservePointerOnDelete: r.preservePointerOnDelete,
                                    ptr: r.ptr,
                                    ptrType: r.ptrType,
                                    smartPtr: r.smartPtr,
                                    smartPtrType: r.smartPtrType,
                                },
                            },
                        }),
                    );
                    return ((e.$$.count.value += 1), (e.$$.deleteScheduled = !1), e);
                }
            },
            delete() {
                (this.$$.ptr || eP(this),
                    this.$$.deleteScheduled &&
                        !this.$$.preservePointerOnDelete &&
                        e$("Object already scheduled for deletion"),
                    eS(this),
                    eD(this.$$),
                    this.$$.preservePointerOnDelete || ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
            },
            isDeleted() {
                return !this.$$.ptr;
            },
            deleteLater() {
                return (
                    this.$$.ptr || eP(this),
                    this.$$.deleteScheduled &&
                        !this.$$.preservePointerOnDelete &&
                        e$("Object already scheduled for deletion"),
                    eA.push(this),
                    1 === eA.length && v && v(eM),
                    (this.$$.deleteScheduled = !0),
                    this
                );
            },
        }),
        (r = Symbol.dispose) && (e[r] = e.delete),
        Object.assign(eY.prototype, {
            getPointee(e) {
                return (this.rawGetPointee && (e = this.rawGetPointee(e)), e);
            },
            destructor(e) {
                this.rawDestructor?.(e);
            },
            readValueFromPointer: eL,
            fromWireType: function (e) {
                var r,
                    t = this.getPointee(e);
                if (!t) return (this.destructor(e), null);
                var n =
                    eq[
                        ((e, r) => {
                            for (void 0 === r && e$("ptr should not be undefined"); e.baseClass;)
                                ((r = e.upcast(r)), (e = e.baseClass));
                            return r;
                        })(this.registeredClass, t)
                    ];
                if (void 0 !== n)
                    if (0 === n.$$.count.value) return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
                    else {
                        var o = n.clone();
                        return (this.destructor(e), o);
                    }
                function a() {
                    return this.isSmartPointer
                        ? eK(this.registeredClass.instancePrototype, {
                              ptrType: this.pointeeType,
                              ptr: t,
                              smartPtrType: this,
                              smartPtr: e,
                          })
                        : eK(this.registeredClass.instancePrototype, { ptrType: this, ptr: e });
                }
                var i = eW[this.registeredClass.getActualType(t)];
                if (!i) return a.call(this);
                r = this.isConst ? i.constPointerType : i.pointerType;
                var s = eH(t, this.registeredClass, r.registeredClass);
                return null === s
                    ? a.call(this)
                    : this.isSmartPointer
                      ? eK(r.registeredClass.instancePrototype, { ptrType: r, ptr: s, smartPtrType: this, smartPtr: e })
                      : eK(r.registeredClass.instancePrototype, { ptrType: r, ptr: s });
            },
        }),
        n.noExitRuntime && n.noExitRuntime,
        n.print && (N = n.print),
        n.printErr && (R = n.printErr),
        n.arguments && n.arguments,
        n.thisProgram && (O = n.thisProgram));
    var rC = n.preInit;
    if (rC) for ("function" == typeof rC && (n.preInit = rC = [rC]); rC.length > 0;) rC.shift()();
    n.ccall = (e, r, t, o, a) => {
        var i,
            s = {
                string: (e) => {
                    var r,
                        t,
                        n,
                        o = 0;
                    return (null != e && 0 !== e && ((t = Q((r = e)) + 1), eg(r, (n = T(t)), t), (o = n)), o);
                },
                array: (e) => {
                    let r;
                    var t = ((r = e.length), T(r));
                    return (l.set(e, t), t);
                },
            },
            u = n["_" + e],
            d = [],
            c = 0;
        if (o)
            for (var h = 0; h < o.length; h++) {
                var f = s[t[h]];
                f ? (c || (c = e9()), (d[h] = f(o[h]))) : (d[h] = o[h]);
            }
        var m = u(...d);
        return ((i = m), c && e7(c), (m = "string" === r ? ep(i) : "boolean" === r ? !!i : i));
    };
    var rS = {
        y: function (e, r, t) {
            ev.varargs = t;
            try {
                var n = ev.getStreamFromFD(e);
                switch (r) {
                    case 0:
                        var o = H();
                        if (o < 0) break;
                        for (; em.streams[o];) o++;
                        return em.dupStream(n, o).fd;
                    case 1:
                    case 2:
                    case 13:
                    case 14:
                        return 0;
                    case 3:
                        return n.flags;
                    case 4:
                        var o = H();
                        return ((n.flags = (-289793 & n.flags) | (289792 & o)), 0);
                    case 12:
                        var o = H();
                        return ((f[(o + 0) >> 1] = 2), 0);
                }
                return -28;
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        U: function (e, r) {
            try {
                return ev.writeStat(r, em.fstat(e));
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        H: function (e, r, t) {
            try {
                var n = ev.getStreamFromFD(e);
                n.getdents ||= em.readdir(n.path);
                for (
                    var o = 0,
                        a = em.llseek(n, 0, 1),
                        i = Math.floor(a / 280),
                        s = Math.min(n.getdents.length, i + Math.floor(t / 280)),
                        u = i;
                    u < s;
                    u++
                ) {
                    var d,
                        c,
                        m,
                        p = n.getdents[u];
                    if ("." === p) ((d = n.node.id), (c = 4));
                    else if (".." === p) ((d = em.lookupPath(n.path, { parent: !0 }).node.id), (c = 4));
                    else {
                        try {
                            m = em.lookupNode(n.node, p);
                        } catch (e) {
                            if (e?.errno === 28) continue;
                            throw e;
                        }
                        ((d = m.id), (c = em.isChrdev(m.mode) ? 2 : em.isDir(m.mode) ? 4 : em.isLink(m.mode) ? 10 : 8));
                    }
                    ((h[(r + o) >> 3] = BigInt(d)),
                        (h[(r + o + 8) >> 3] = BigInt((u + 1) * 280)),
                        (f[(r + o + 16) >> 1] = 280),
                        (l[r + o + 18] = c),
                        eg(p, r + o + 19, 256),
                        (o += 280));
                }
                return (em.llseek(n, 280 * u, 0), o);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        Q: () => 0,
        N: () => 0,
        M: () => 0,
        L: () => 0,
        s: function (e, r, t) {
            ev.varargs = t;
            try {
                var n = ev.getStreamFromFD(e);
                switch (r) {
                    case 21509:
                    case 21510:
                    case 21511:
                    case 21512:
                    case 21524:
                    case 21515:
                        if (!n.tty) return -59;
                        return 0;
                    case 21505:
                        if (!n.tty) return -59;
                        if (n.tty.ops.ioctl_tcgets) {
                            var o = n.tty.ops.ioctl_tcgets(n),
                                a = H();
                            ((u[a >> 2] = o.c_iflag || 0),
                                (u[(a + 4) >> 2] = o.c_oflag || 0),
                                (u[(a + 8) >> 2] = o.c_cflag || 0),
                                (u[(a + 12) >> 2] = o.c_lflag || 0));
                            for (var i = 0; i < 32; i++) l[a + i + 17] = o.c_cc[i] || 0;
                        }
                        return 0;
                    case 21506:
                    case 21507:
                    case 21508:
                        if (!n.tty) return -59;
                        if (n.tty.ops.ioctl_tcsets) {
                            for (
                                var a = H(),
                                    s = u[a >> 2],
                                    d = u[(a + 4) >> 2],
                                    c = u[(a + 8) >> 2],
                                    h = u[(a + 12) >> 2],
                                    m = [],
                                    i = 0;
                                i < 32;
                                i++
                            )
                                m.push(l[a + i + 17]);
                            return n.tty.ops.ioctl_tcsets(n.tty, r, {
                                c_iflag: s,
                                c_oflag: d,
                                c_cflag: c,
                                c_lflag: h,
                                c_cc: m,
                            });
                        }
                        return 0;
                    case 21519:
                        if (!n.tty) return -59;
                        var a = H();
                        return ((u[a >> 2] = 0), 0);
                    case 21520:
                        if (!n.tty) return -59;
                        return -28;
                    case 21537:
                    case 21531:
                        var a = H();
                        return em.ioctl(n, r, a);
                    case 21523:
                        if (!n.tty) return -59;
                        if (n.tty.ops.ioctl_tiocgwinsz) {
                            var p = n.tty.ops.ioctl_tiocgwinsz(n.tty),
                                a = H();
                            ((f[a >> 1] = p[0]), (f[(a + 2) >> 1] = p[1]));
                        }
                        return 0;
                    default:
                        return -28;
                }
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        R: function (e, r) {
            try {
                return ((e = ev.getStr(e)), ev.writeStat(r, em.lstat(e)));
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        S: function (e, r, t, n) {
            try {
                r = ev.getStr(r);
                var o = 256 & n,
                    a = 4096 & n;
                return ((n &= -6401), (r = ev.calculateAt(e, r, a)), ev.writeStat(t, o ? em.lstat(r) : em.stat(r)));
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        z: function (e, r, t, n) {
            ev.varargs = n;
            try {
                ((r = ev.getStr(r)), (r = ev.calculateAt(e, r)));
                var o = n ? H() : 0;
                return (64 & t && (o &= ~ev.currentUmask), em.open(r, t, o).fd);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        T: function (e, r) {
            try {
                return ((e = ev.getStr(e)), ev.writeStat(r, em.stat(e)));
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        W: () => U(""),
        C: (e, r, t, n, o) => {
            r = ew(r);
            let a = 0n === n,
                i = (e) => e;
            if (a) {
                let e = 8 * t;
                o = (i = (r) => BigInt.asUintN(e, r))(o);
            }
            e_(e, {
                name: r,
                fromWireType: i,
                toWireType: (e, r) => ("number" == typeof r && (r = BigInt(r)), r),
                readValueFromPointer: eT(r, t, !a),
                destructorFunction: null,
            });
        },
        _: (e, r, t, n) => {
            e_(e, {
                name: (r = ew(r)),
                fromWireType: function (e) {
                    return !!e;
                },
                toWireType: function (e, r) {
                    return r ? t : n;
                },
                readValueFromPointer: function (e) {
                    return this.fromWireType(d[e]);
                },
                destructorFunction: null,
            });
        },
        o: (e, r, t, n, o, a, i, s, l, u, d, c, h) => {
            ((d = ew(d)), (a = eQ(o, a)), (s &&= eQ(i, s)), (u &&= eQ(l, u)), (h = eQ(c, h)));
            var f,
                m,
                p = (m = (f = (f = d).replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0)) >= 48 && m <= 57 ? `_${f}` : f;
            (eR(p, function () {
                e2(`Cannot construct ${d} due to unbound types`, [n]);
            }),
                e4([e, r, t], n ? [n] : [], (r) => {
                    r = r[0];
                    var t,
                        o = n ? (t = r.registeredClass).instancePrototype : ex.prototype,
                        i = eO(d, function () {
                            for (var e = arguments.length, r = Array(e), t = 0; t < e; t++) r[t] = arguments[t];
                            if (Object.getPrototypeOf(this) !== l) throw new ek(`Use 'new' to construct ${d}`);
                            if (void 0 === c.constructor_body) throw new ek(`${d} has no accessible constructor`);
                            var n = c.constructor_body[r.length];
                            if (void 0 === n)
                                throw new ek(
                                    `Tried to invoke ctor of ${d} with invalid number of parameters (${r.length}) - expected (${Object.keys(c.constructor_body).toString()}) parameters instead!`,
                                );
                            return n.apply(this, r);
                        }),
                        l = Object.create(o, { constructor: { value: i } });
                    i.prototype = l;
                    var c = new ej(d, i, l, h, t, a, s, u);
                    c.baseClass && ((c.baseClass.__derivedClasses ??= []), c.baseClass.__derivedClasses.push(c));
                    var f = new eY(d, c, !0, !1, !1),
                        m = new eY(d + "*", c, !1, !1, !1),
                        v = new eY(d + " const*", c, !1, !0, !1);
                    return ((eW[e] = { pointerType: m, constPointerType: v }), eZ(p, i), [f, m, v]);
                }));
        },
        q: (e, r, t, n, o, a) => {
            var i = e3(r, t);
            ((o = eQ(n, o)),
                e4([], [e], (e) => {
                    e = e[0];
                    var t = `constructor ${e.name}`;
                    if (
                        (void 0 === e.registeredClass.constructor_body && (e.registeredClass.constructor_body = []),
                        void 0 !== e.registeredClass.constructor_body[r - 1])
                    )
                        throw new ek(
                            `Cannot register multiple constructors with identical number of parameters (${r - 1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`,
                        );
                    return (
                        (e.registeredClass.constructor_body[r - 1] = () => {
                            e2(`Cannot construct ${e.name} due to unbound types`, i);
                        }),
                        e4(
                            [],
                            i,
                            (n) => (
                                n.splice(1, 0, null),
                                (e.registeredClass.constructor_body[r - 1] = re(t, n, null, o, a)),
                                []
                            ),
                        ),
                        []
                    );
                }));
        },
        b: (e, r, t, n, o, a, i, s, l, u) => {
            var d = e3(t, n);
            ((r = rr((r = ew(r)))),
                (a = eQ(o, a, l)),
                e4([], [e], (e) => {
                    e = e[0];
                    var n = `${e.name}.${r}`;
                    function o() {
                        e2(`Cannot call ${n} due to unbound types`, d);
                    }
                    (r.startsWith("@@") && (r = Symbol[r.substring(2)]),
                        s && e.registeredClass.pureVirtualFunctions.push(r));
                    var u = e.registeredClass.instancePrototype,
                        c = u[r];
                    return (
                        void 0 === c || (void 0 === c.overloadTable && c.className !== e.name && c.argCount === t - 2)
                            ? ((o.argCount = t - 2), (o.className = e.name), (u[r] = o))
                            : (eN(u, r, n), (u[r].overloadTable[t - 2] = o)),
                        e4([], d, (o) => {
                            var s = re(n, o, e, a, i, l);
                            return (
                                void 0 === u[r].overloadTable
                                    ? ((s.argCount = t - 2), (u[r] = s))
                                    : (u[r].overloadTable[t - 2] = s),
                                []
                            );
                        }),
                        []
                    );
                }));
        },
        D: (e, r, t) => {
            ((e = ew(e)), e4([], [r], (r) => ((r = r[0]), (n[e] = r.fromWireType(t)), [])));
        },
        Y: rl,
        v: (e, r, t, o, a) => {
            r = ew(r);
            let i = a ? (1 === a ? "number" : "string") : "object";
            switch (i) {
                case "object":
                    function s() {}
                    ((s.values = {}),
                        e_(e, {
                            name: r,
                            constructor: s,
                            valueType: i,
                            fromWireType: function (e) {
                                return this.constructor.values[e];
                            },
                            toWireType: (e, r) => r.value,
                            readValueFromPointer: ru(r, t, o),
                            destructorFunction: null,
                        }),
                        eR(r, s));
                    break;
                case "number":
                    var l = {};
                    (e_(e, {
                        name: r,
                        keysMap: l,
                        valueType: i,
                        fromWireType: (e) => e,
                        toWireType: (e, r) => r,
                        readValueFromPointer: ru(r, t, o),
                        destructorFunction: null,
                    }),
                        eR(r, l),
                        delete n[r].argCount);
                    break;
                case "string":
                    var l = {};
                    (e_(e, {
                        name: r,
                        valuesMap: {},
                        reverseMap: {},
                        keysMap: l,
                        valueType: i,
                        fromWireType: function (e) {
                            return this.reverseMap[e];
                        },
                        toWireType: function (e, r) {
                            return this.valuesMap[r];
                        },
                        readValueFromPointer: ru(r, t, o),
                        destructorFunction: null,
                    }),
                        eR(r, l),
                        delete n[r].argCount);
            }
        },
        i: (e, r, t) => {
            var n = rd(e, "enum");
            switch (((r = ew(r)), n.valueType)) {
                case "object":
                    var o = n.constructor,
                        a = Object.create(n.constructor.prototype, {
                            value: { value: t },
                            constructor: { value: eO(`${n.name}_${r}`, function () {}) },
                        });
                    ((o.values[t] = a), (o[r] = a));
                    break;
                case "number":
                    n.keysMap[r] = t;
                    break;
                case "string":
                    ((n.valuesMap[r] = t), (n.reverseMap[t] = r), (n.keysMap[r] = r));
            }
        },
        B: (e, r, t) => {
            e_(e, {
                name: (r = ew(r)),
                fromWireType: (e) => e,
                toWireType: (e, r) => r,
                readValueFromPointer: ((e, r) => {
                    switch (r) {
                        case 4:
                            return function (e) {
                                return this.fromWireType(g[e >> 2]);
                            };
                        case 8:
                            return function (e) {
                                return this.fromWireType(w[e >> 3]);
                            };
                        default:
                            throw TypeError(`invalid float width (${r}): ${e}`);
                    }
                })(r, t),
                destructorFunction: null,
            });
        },
        u: (e, r, t, n, o, a, i, s) => {
            var l = e3(r, t);
            ((e = rr((e = ew(e)))),
                (o = eQ(n, o, i)),
                eR(
                    e,
                    function () {
                        e2(`Cannot call ${e} due to unbound types`, l);
                    },
                    r - 1,
                ),
                e4([], l, (t) => {
                    var n = [t[0], null].concat(t.slice(1));
                    return (eZ(e, re(e, n, null, o, a, i), r - 1), []);
                }));
        },
        j: (e, r, t, n, o) => {
            r = ew(r);
            let a = (e) => e;
            if (0 === n) {
                var i = 32 - 8 * t;
                o = (a = (e) => (e << i) >>> i)(o);
            }
            e_(e, {
                name: r,
                fromWireType: a,
                toWireType: (e, r) => r,
                readValueFromPointer: eT(r, t, 0 !== n),
                destructorFunction: null,
            });
        },
        d: (e, r, t) => {
            var n = [
                Int8Array,
                Uint8Array,
                Int16Array,
                Uint16Array,
                Int32Array,
                Uint32Array,
                Float32Array,
                Float64Array,
                BigInt64Array,
                BigUint64Array,
            ][r];
            function o(e) {
                var r = c[e >> 2],
                    t = c[(e + 4) >> 2];
                return new n(l.buffer, t, r);
            }
            e_(
                e,
                { name: (t = ew(t)), fromWireType: o, readValueFromPointer: o },
                { ignoreDuplicateRegistrations: !0 },
            );
        },
        da: (e, r, t, n, o, a, i, s, l, u, d, c) => {
            ((t = ew(t)),
                (a = eQ(o, a)),
                (s = eQ(i, s)),
                (u = eQ(l, u)),
                (c = eQ(d, c)),
                e4([e], [r], (e) => ((e = e[0]), [new eY(t, e.registeredClass, !1, !1, !0, e, n, a, s, u, c)])));
        },
        Z: (e, r) => {
            e_(e, {
                name: (r = ew(r)),
                fromWireType(e) {
                    var r,
                        t = c[e >> 2];
                    return ((r = ep(e + 4, t, !0)), b(e), r);
                },
                toWireType(e, r) {
                    r instanceof ArrayBuffer && (r = new Uint8Array(r));
                    var t,
                        n = "string" == typeof r;
                    (n ||
                        (ArrayBuffer.isView(r) && 1 == r.BYTES_PER_ELEMENT) ||
                        e$("Cannot pass non-string to std::string"),
                        (t = n ? Q(r) : r.length));
                    var o = E(4 + t + 1),
                        a = o + 4;
                    if (((c[o >> 2] = t), n))
                        if (0)
                            for (var i = 0; i < t; ++i) {
                                var s = r.charCodeAt(i);
                                (s > 255 && (b(o), e$("String has UTF-16 code units that do not fit in 8 bits")),
                                    (d[a + i] = s));
                            }
                        else eg(r, a, t + 1);
                    else d.set(r, a);
                    return (null !== e && e.push(b, o), o);
                },
                readValueFromPointer: eL,
                destructorFunction(e) {
                    b(e);
                },
            });
        },
        t: (e, r, t) => {
            var n, o, a;
            ((t = ew(t)),
                2 === r ? ((n = rh), (o = rf), (a = rm)) : ((n = rp), (o = rv), (a = rg)),
                e_(e, {
                    name: t,
                    fromWireType: (e) => {
                        var t = c[e >> 2],
                            o = n(e + 4, t * r, !0);
                        return (b(e), o);
                    },
                    toWireType: (e, n) => {
                        "string" != typeof n && e$(`Cannot pass non-string to C++ string type ${t}`);
                        var i = a(n),
                            s = E(4 + i + r);
                        return ((c[s >> 2] = i / r), o(n, s + 4, i + r), null !== e && e.push(b, s), s);
                    },
                    readValueFromPointer: eL,
                    destructorFunction(e) {
                        b(e);
                    },
                }));
        },
        m: (e, r) => {
            rl(e);
        },
        $: (e, r) => {
            e_(e, { isVoid: !0, name: (r = ew(r)), fromWireType: () => void 0, toWireType: (e, r) => void 0 });
        },
        ea: (e, r) => {
            ((e = ri.toValue(e)), (r = ri.toValue(r)), e.set(r));
        },
        g: (e, r, t) => {
            var n,
                o,
                a,
                [i, ...s] = ((e, r) => {
                    for (var t = Array(e), n = 0; n < e; ++n) t[n] = rd(c[(r + 4 * n) >> 2], `parameter ${n}`);
                    return t;
                })(e, r),
                l = i.toWireType.bind(i),
                u = s.map((e) => e.readValueFromPointer.bind(e));
            e--;
            var d = { toValue: ri.toValue },
                h = u.map((e, r) => {
                    var t = `argFromPtr${r}`;
                    return ((d[t] = e), `${t}(args${r ? "+" + 8 * r : ""})`);
                });
            switch (t) {
                case 0:
                    n = "toValue(handle)";
                    break;
                case 2:
                    n = "new (toValue(handle))";
                    break;
                case 3:
                    n = "";
                    break;
                case 1:
                    ((d.getStringOrSymbol = rb), (n = "toValue(handle)[getStringOrSymbol(methodName)]"));
            }
            ((n += `(${h})`),
                i.isVoid ||
                    ((d.toReturnWire = l),
                    (d.emval_returnValue = ry),
                    (n = `return emval_returnValue(toReturnWire, destructorsRef, ${n})`)),
                (n = `return function (handle, methodName, destructorsRef, args) {
${n}
}`));
            var f = Function(Object.keys(d), n)(...Object.values(d));
            return (
                (o = eO(`methodCaller<(${s.map((e) => e.name)}) => ${i.name}>`, f)), (a = rw.length), rw.push(o), a
            );
        },
        a: ra,
        n: (e) => (e ? ((e = rb(e)), ri.toHandle(globalThis[e])) : ri.toHandle(globalThis)),
        l: (e, r) => ((e = ri.toValue(e)), (r = ri.toValue(r)), ri.toHandle(e[r])),
        c: (e) => {
            e > 9 && (rn[e + 1] += 1);
        },
        E: (e, r) => (e = ri.toValue(e)) instanceof (r = ri.toValue(r)),
        f: (e, r, t, n, o) => rw[e](r, t, n, o),
        h: (e) => ri.toHandle(rb(e)),
        r: () => ri.toHandle({}),
        e: (e) => {
            (e6(ri.toValue(e)), ra(e));
        },
        k: (e, r, t) => {
            ((e = ri.toValue(e)), (r = ri.toValue(r)), (t = ri.toValue(t)), (e[r] = t));
        },
        F: (e) => {
            if ((e = ri.toValue(e)) instanceof WebAssembly.Exception) {
                M();
                var r,
                    t = ((r = e.getArg(D, 0)), S(r));
                C(t);
            }
            throw e;
        },
        J: function (e, r) {
            var t = new Date(1e3 * (e = rk(e)));
            if (isNaN(t.getTime())) return 1;
            ((u[r >> 2] = t.getUTCSeconds()),
                (u[(r + 4) >> 2] = t.getUTCMinutes()),
                (u[(r + 8) >> 2] = t.getUTCHours()),
                (u[(r + 12) >> 2] = t.getUTCDate()),
                (u[(r + 16) >> 2] = t.getUTCMonth()),
                (u[(r + 20) >> 2] = t.getUTCFullYear() - 1900),
                (u[(r + 24) >> 2] = t.getUTCDay()));
            var n = Date.UTC(t.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
                o = ((t.getTime() - n) / 864e5) | 0;
            return ((u[(r + 28) >> 2] = o), 0);
        },
        I: function (e, r, t, n, o, a) {
            a = rk(a);
            try {
                var i = ev.getStreamFromFD(o);
                2 & t && ev.doMsync(e, i, r, n, a);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return -e.errno;
            }
        },
        X: (e, r, t, n) => {
            var o = new Date().getFullYear(),
                a = new Date(o, 0, 1),
                i = new Date(o, 6, 1),
                s = a.getTimezoneOffset(),
                l = i.getTimezoneOffset(),
                d = Math.max(s, l);
            ((c[e >> 2] = 60 * d), (u[r >> 2] = Number(s != l)));
            var h = (e) => {
                    var r = Math.abs(e),
                        t = String(Math.floor(r / 60)).padStart(2, "0"),
                        n = String(r % 60).padStart(2, "0");
                    return `UTC${e >= 0 ? "-" : "+"}${t}${n}`;
                },
                f = h(s),
                m = h(l);
            l < s ? (eg(f, t, 17), eg(m, n, 17)) : (eg(f, n, 17), eg(m, t, 17));
        },
        V: function (e, r, t) {
            if (((r = rk(r)), !(e >= 0 && e <= 3))) return 28;
            if (0 === e) n = r$();
            else {
                0;
                n = performance.now();
            }
            var n,
                o = Math.round(1e6 * n);
            return ((h[t >> 3] = BigInt(o)), 0);
        },
        ca: (e) => {
            console.error(ep(e));
        },
        aa: (e) => {
            console.log(ep(e));
        },
        ba: (e) => {
            console.warn(ep(e));
        },
        A: r$,
        G: (e) => {
            var r = d.length;
            if ((e >>>= 0) > 0x80000000) return !1;
            for (var t = 1; t <= 4; t *= 2) {
                var n = r * (1 + 0.2 / t);
                if (((n = Math.min(n, e + 0x6000000)), r_(Math.min(0x80000000, en(Math.max(e, n), 65536))))) return !0;
            }
            return !1;
        },
        O: (e, r) => {
            var t = 0,
                n = 0;
            for (var o of rP()) {
                var a = r + t;
                ((c[(e + n) >> 2] = a), (t += eg(o, a, 1 / 0) + 1), (n += 4));
            }
            return 0;
        },
        P: (e, r) => {
            var t = rP();
            c[e >> 2] = t.length;
            var n = 0;
            for (var o of t) n += Q(o) + 1;
            return ((c[r >> 2] = n), 0);
        },
        p: function (e) {
            try {
                var r = ev.getStreamFromFD(e);
                return (em.close(r), 0);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return e.errno;
            }
        },
        w: function (e, r, t, n) {
            try {
                var o = ev.getStreamFromFD(e),
                    a = ((e, r, t, n) => {
                        for (var o = 0, a = 0; a < t; a++) {
                            var i = c[r >> 2],
                                s = c[(r + 4) >> 2];
                            r += 8;
                            try {
                                var u = em.read(e, l, i, s, n);
                            } catch (e) {
                                if (o > 0 && e instanceof em.ErrnoError && (6 == e.errno || 6 == e.errno)) break;
                                throw e;
                            }
                            if (u < 0) return -1;
                            if (((o += u), u < s)) break;
                            void 0 !== n && (n += u);
                        }
                        return o;
                    })(o, r, t);
                return ((c[n >> 2] = a), 0);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return e.errno;
            }
        },
        K: function (e, r, t, n) {
            r = rk(r);
            try {
                if (isNaN(r)) return 22;
                var o = ev.getStreamFromFD(e);
                return (
                    em.llseek(o, r, t),
                    (h[n >> 3] = BigInt(o.position)),
                    o.getdents && !r && 0 === t && (o.getdents = null),
                    0
                );
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return e.errno;
            }
        },
        x: function (e, r, t, n) {
            try {
                var o = ev.getStreamFromFD(e),
                    a = ((e, r, t) => {
                        if (1 == t) return em.write(e, l, c[r >> 2], c[(r + 4) >> 2], void 0);
                        for (var n = 0, o = 0, a = r; o < t; o++, a += 8) n += c[(a + 4) >> 2];
                        for (var i = new Uint8Array(n), s = 0, o = 0; o < t; o++, r += 8) {
                            var u = c[r >> 2],
                                h = c[(r + 4) >> 2];
                            (i.set(d.subarray(u, u + h), s), (s += h));
                        }
                        return em.write(e, i, 0, n, void 0);
                    })(o, r, t);
                return ((c[n >> 2] = a), 0);
            } catch (e) {
                if (void 0 === em || "ErrnoError" !== e.name) throw e;
                return e.errno;
            }
        },
    };
    return (
        (x = await (async function () {
            function e(e) {
                var r;
                return (
                    (y = (r = x = e.exports).ha),
                    (E = n._malloc = r.ka),
                    (b = n._free = r.la),
                    (k = r.ma),
                    ($ = r.na),
                    (_ = r.oa),
                    (T = r.pa),
                    (P = r.qa),
                    (C = r.ra),
                    (S = r.sa),
                    (M = r.ta),
                    (F = r.fa),
                    (A = r.ia),
                    (D = r.ja),
                    B(),
                    x
                );
            }
            var r = { a: rS },
                l = n.instantiateWasm;
            return l
                ? new Promise((t) => {
                      l(r, (r) => t(e(r)));
                  })
                : ((s ??= (function () {
                      if (n.locateFile) {
                          var e;
                          return ((e = "libdave.wasm"), n.locateFile ? n.locateFile(e, W) : W + e);
                      }
                      return new URL(t(264219), t.b).href;
                  })()),
                  e(
                      (
                          await (async function (e, r, t) {
                              if (!e)
                                  try {
                                      var n = fetch(r, { credentials: "same-origin" });
                                      return await WebAssembly.instantiateStreaming(n, t);
                                  } catch (e) {
                                      (R(`wasm streaming compile failed: ${e}`),
                                          R("falling back to ArrayBuffer instantiation"));
                                  }
                              return (async function (e, r) {
                                  try {
                                      var t = await (async function (e) {
                                          if (!i)
                                              try {
                                                  var r = await o(e);
                                                  return new Uint8Array(r);
                                              } catch {}
                                          if (a) return a(e);
                                          throw "both async and sync fetching of the wasm failed";
                                      })(e);
                                      return await WebAssembly.instantiate(t, r);
                                  } catch (e) {
                                      (R(`failed to asynchronously prepare wasm: ${e}`), U(e));
                                  }
                              })(r, t);
                          })(i, s, r)
                      ).instance,
                  ));
        })()),
        await (async function () {
            ((e = n.preRun) && ("function" == typeof e && (e = [e]), L.push(...e)),
                I(L),
                ed && (await (async () => eu)()));
            var e,
                r,
                t = n.setStatus;
            (t && (t("Running..."), await new Promise((e) => setTimeout(e, 1)), setTimeout(t, 1, "")),
                j ||
                    ((z = !0),
                    n.noFSInit || em.initialized || em.init(),
                    et.init(),
                    x.ga(),
                    (em.ignorePermissions = !1),
                    n.onRuntimeInitialized?.(),
                    (r = n.postRun) && ("function" == typeof r && (r = [r]), V.push(...r)),
                    I(V)));
        })(),
        n
    );
};
