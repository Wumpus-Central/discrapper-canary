var n = s(472587);
s.d(
    t,
    {},
    {
        p: function (e) {
            if (e.length > 16e3 || !e.includes(n.Az)) return null;
            let t = e
                    .trim()
                    .replace(/^```(?:capture)?\n/, "")
                    .replace(/\n```$/, ""),
                s = t.split("\n"),
                r = n.bI.exec(s[0]);
            if (null == r) return null;
            let l = /^\ud83d\udd0d Capture: ([1-9]\d*)\. (.+)$/.exec(s[1] ?? "");
            if (null == l || !Number.isSafeInteger(Number(l[1]))) return null;
            let i = new Map();
            for (let e of s.slice(2)) {
                let t = e.indexOf(": ");
                -1 !== t && i.set(e.slice(0, t), e.slice(t + 2));
            }
            if (!["tag", "class", "aria/text", "size", "path", "route"].every((e) => i.has(e))) return null;
            let [a, ...u] = i.get("size").split(" \xb7 ");
            return /^\d+\xd7\d+$/.test(a) && /^[a-z][\w-]*$/.test(i.get("tag"))
                ? {
                      id: r[1],
                      number: Number(l[1]),
                      raw: `\`\`\`
${t}
\`\`\``,
                      reference: {
                          name: l[2],
                          tag: i.get("tag"),
                          classes: i.get("class"),
                          signals: i.get("aria/text"),
                          size: a,
                          styles: u.join(" \xb7 "),
                          components: i.get("component")?.split(" \u203A ") ?? [],
                          source: i.get("source"),
                          tokens: i.get("token matches") ?? i.get("tokens") ?? "",
                          path: i.get("path"),
                          route: i.get("route"),
                      },
                  }
                : null;
        },
        t: function (e) {
            return Object.fromEntries(
                e.styles.split(" \xb7 ").map((e) => {
                    let t = e.indexOf(" ");
                    return [e.slice(0, t), e.slice(t + 1)];
                }),
            );
        },
    },
);
