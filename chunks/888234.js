Object.defineProperty(t, "__esModule", { value: !0 });
let r = RegExp("^\\s*(?:\\(?(?:GMT|UTC)\\s?)?([+-])(\\d{1,2})(?::?(\\d{2}))?\\)?", "i");
t.default = class {
    refine(e, t) {
        return (
            t.forEach(function (t) {
                if (t.start.isCertain("timezoneOffset")) return;
                let n = e.text.substring(t.index + t.text.length),
                    i = r.exec(n);
                if (!i) return;
                e.debug(() => {
                    console.log(`Extracting timezone: '${i[0]}' into : ${t}`);
                });
                let a = 60 * parseInt(i[2]) + parseInt(i[3] || "0");
                a > 840 ||
                    ("-" === i[1] && (a = -a),
                    null != t.end && t.end.assign("timezoneOffset", a),
                    t.start.assign("timezoneOffset", a),
                    (t.text += i[0]));
            }),
            t
        );
    }
};
