# deny 规则当场拦下读取 .env
ITEMS = [
    dict(ref=0, r=[24, 30, 492, 74], en='By default, Claude can read .env', t='默认情况下，Claude 可以读取 .env', group='cap', weight=500, size=29),
    dict(ref=72, r=[26, 30, 752, 76], en='With a deny rule, Claude Code blocks it right there', t='有了 deny 规则，Claude Code 当场就把它拦下', group='cap', weight=500, size=29),
]
