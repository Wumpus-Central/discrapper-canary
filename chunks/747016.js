n.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.trim();
            if (null == t || !t.includes("\\")) return null;
            let n = t.split("\\", 2);
            return n.every((e) => "" === e.trim())
                ? null
                : n
                      .join("\\")
                      .trim()
                      .replace(/Dev_[0-9a-f]{12,}/gi, "Dev_<redacted>")
                      .replace(/(^|[_&\\])[0-9a-f]{12,}(?=$|[_&\\])/gi, "$1<redacted>");
        },
    },
);
