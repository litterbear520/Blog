export default { steps: [
  {
    title: '回收两个 unreachable object',
    body: [
      '`node1` 的 `left` 是 `node2`，`node2` 的 `parent` 是 `node1`。把两个变量都删除掉以后，`gc.collect()` 回收了两个 object。',
    ],
    file: 'main.py',
    lines: [[9, 11], [13, 14], [16, 16]],
    files: {
      'main.py': `import gc

class TreeNode:
    def __init__(self, parent=None):
        self.left = None
        self.right = None
        self.parent = parent

node1 = TreeNode()
node2 = TreeNode(parent=node1)
node1.left = node2

del node1
del node2

print(f"Unreachable objects: {gc.collect()}")
`,
    },
    runs: [{ cmd: 'python main.py', exit: 0, output: `Unreachable objects: 2
` }],
  },
  {
    title: '建立以后直接删除',
    body: [
      '第 9 行运行完，新建的 `TreeNode` 上面有一个引用。第 11 行删除 `node1`，引用变成 0，它就被自动回收了。',
    ],
    file: 'main.py',
    lines: [[9, 9], [11, 11]],
    files: {
      'main.py': `import gc

class TreeNode:
    def __init__(self, parent=None):
        self.left = None
        self.right = None
        self.parent = parent

node1 = TreeNode()

del node1

# node2 = TreeNode(parent=node1)
# node1.left = node2
#
# del node1
# del node2
#
# print(f"Unreachable objects: {gc.collect()}")
`,
    },
    runs: [],
  },
  {
    title: '只有 node2.parent',
    body: [
      '注释掉第 11 行，只剩 `node2.parent` 指向 `node1` 的对象。两个变量删除以后，两个对象都被自动回收，unreachable objects 是 0。',
    ],
    file: 'main.py',
    lines: [[10, 11]],
    files: {
      'main.py': `import gc

class TreeNode:
    def __init__(self, parent=None):
        self.left = None
        self.right = None
        self.parent = parent

node1 = TreeNode()
node2 = TreeNode(parent=node1)
# node1.left = node2

del node1
del node2

print(f"Unreachable objects: {gc.collect()}")
`,
    },
    runs: [{ cmd: 'python main.py', exit: 0, output: `Unreachable objects: 0
` }],
  },
  {
    title: '加上 node1.left',
    body: [
      '恢复第 11 行，两个对象互相引用。第 13、14 行删除两个变量以后，它们身上还各有一个引用，要靠第 16 行的 `gc.collect()` 回收。',
    ],
    file: 'main.py',
    lines: [[11, 11], [13, 14], [16, 16]],
    files: {
      'main.py': `import gc

class TreeNode:
    def __init__(self, parent=None):
        self.left = None
        self.right = None
        self.parent = parent

node1 = TreeNode()
node2 = TreeNode(parent=node1)
node1.left = node2

del node1
del node2

print(f"Unreachable objects: {gc.collect()}")
`,
    },
    runs: [{ cmd: 'python main.py', exit: 0, output: `Unreachable objects: 2
` }],
  },
] };
