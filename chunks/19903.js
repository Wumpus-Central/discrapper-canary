Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = RegExp(`^\\s*(${n.YEAR_PATTERN})`, "i");
t.default = class {
    refine(e, t) {
        return (
            t.forEach(function (t) {
                if (!t.start.isDateWithUnknownYear()) return;
                let r = e.text.substring(t.index + t.text.length),
                    a = i.exec(r);
                if (!a || a[0].trim().length <= 3) return;
                e.debug(() => {
                    console.log(`Extracting year: '${a[0]}' into : ${t}`);
                });
                let o = (0, n.parseYear)(a[1]);
                (null != t.end && t.end.assign("year", o), t.start.assign("year", o), (t.text += a[0]));
            }),
            t
        );
    }
};
