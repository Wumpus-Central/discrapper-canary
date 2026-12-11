var n = i(477900),
    s = i(582128),
    a = i(307955),
    l = i(693591),
    r = i(146587);
function o() {
    return [{ name: r.intl.string(r.t["Sp2NF+"]), extensions: ["jpg", "jpeg", "jfif", "png", "gif", "webp", "avif"] }];
}
function p(e, t, i) {
    if (null != e) {
        let n = new FileReader();
        ((n.onload = (n) => {
            "string" == typeof n.target?.result &&
                ((n) => {
                    if (e.type === l.a.MP4) return t(n, e);
                    let s = new Image();
                    ((s.src = n),
                        (s.onload = () => {
                            t(n, e);
                        }),
                        (s.onerror = () => {
                            i();
                        }));
                })(n.target.result);
        }),
            n.readAsDataURL(e));
    }
}
class h extends s.PureComponent {
    _ref = s.createRef();
    _isMounted = !1;
    static defaultProps = { multiple: !0, tabIndex: -1, maxFileSizeBytes: 1 / 0 };
    componentDidMount() {
        this._isMounted = !0;
    }
    handleFileChange = (e) => {
        let { onFileSizeError: t, maxFileSizeBytes: i } = this.props;
        if ((e.stopPropagation(), e.preventDefault(), null != e.currentTarget.files))
            for (let n = 0; n < e.currentTarget.files.length; n++) {
                let s = e.currentTarget.files[n];
                if (s.size > i) {
                    t?.(i, s.size);
                    continue;
                }
                p(s, this.handleFileRead, this.handleFileError);
            }
    };
    activateUploadDialogue() {
        this._ref.current?.activateUploadDialogue();
    }
    handleFileRead = (e, t) => {
        let { onChange: i } = this.props;
        this._isMounted && i(e, t);
    };
    handleFileError = async () => {
        let { openUploadError: e } = await Promise.resolve().then(i.bind(i, 16407));
        e({ title: r.intl.string(r.t["0egKg3"]), help: r.intl.string(r.t["7PnXqu"]) });
    };
    render() {
        let {
            multiple: e,
            disabled: t,
            className: i,
            tabIndex: s,
            "aria-label": l,
            "aria-hidden": r,
            filters: p,
            title: h,
        } = this.props;
        return (0, n.jsx)(a.A, {
            ref: this._ref,
            onClick: this.props.onClick,
            onChange: this.handleFileChange,
            filters: p ?? o(),
            multiple: e,
            disabled: t,
            className: i,
            tabIndex: s,
            "aria-label": l,
            "aria-hidden": r,
            title: h,
        });
    }
}
i.d(t, {}, { Ay: h, JF: p, gA: o });
