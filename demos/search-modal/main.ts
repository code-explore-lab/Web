// const input = document.querySelector('.search-input') as HTMLInputElement
// const panel = document.getElementById('panel') as HTMLDivElement
// const wrap  = document.querySelector('.search-wrap') as HTMLDivElement

// const list = [
//   '1. 两数之和',
//   '2. 两数相加',
//   '3. 无重复字符的最长子串',
//   '4. 寻找两个正序数组的中位数',
//   '5. 最长回文子串',
// ]

// // 渲染函数：根据传入的数组，填充面板
// function render(items: string[]) {
//   panel.innerHTML = ''
//   for (const text of items) {
//     const div = document.createElement('div')
//     div.className = 'item'
//     div.textContent = text
//     panel.appendChild(div)
//   }
// }

// // 初始渲染全部数据
// render(list)

// // 点击输入框弹出
// input.addEventListener('click', () => {
//   panel.style.display = 'block'
// })

// // 点击页面其他地方关闭
// document.addEventListener('click', (e) => {
//   const target = e.target as HTMLElement
//   // 如果点击不在 wrap 里面，关闭面板
//   if (!wrap.contains(target)) {
//     panel.style.display = 'none'
//   }
// })


// input.addEventListener('input', () => { 
//   const keyword = input.value.trim().toLowerCase()
//   const filtered = list.filter(item=>item.toLowerCase().includes(keyword))
//   //过滤
//   render(filtered)
// })

const trigger = document.getElementById('trigger') as HTMLButtonElement
const mask = document.getElementById('mask') as HTMLDivElement
const input = document.getElementById('input') as HTMLInputElement
const listEl = document.getElementById('list') as HTMLDivElement
const tabBtns = document.querySelectorAll('.tab') as NodeListOf<HTMLButtonElement>

// 原始题库
const list = [
  '1. 两数之和',
  '2. 两数相加',
  '3. 无重复字符的最长子串',
  '4. 寻找两个正序数组的中位数',
  '5. 最长回文子串',
  '6. Z 字形变换',
  '7. 整数反转',
  '8. 字符串转换整数',
  '9. 回文数',
  '10. 正则表达式匹配',
  '11. 盛最多水的容器',
  '12. 整数转罗马数字',
  '13. 罗马数字转整数',
  '14. 最长公共前缀',
  '15. 三数之和',
]
const data: Record<string, string[]> = {
  problem: [
    '1. 两数之和',
    '2. 两数相加',
    '3. 无重复字符的最长子串',
    '4. 寻找两个正序数组的中位数',
    '5. 最长回文子串',
    '6. Z 字形变换',
    '7. 整数反转',
  ],
  user: ['alice', 'bob', 'leetuser', 'coder001'],
  list: ['热题 100', '数组专题', '动态规划合集']
}

let currentType = 'problem'
function Render() {
  const kw = input.value.trim().toLowerCase()
  const source = data[currentType]
  const filtered = source.filter(item => item.toLowerCase().includes(kw))
  listEl.innerHTML = ''
  for (const text of filtered) {
    const div = document.createElement('div')
    div.className = 'item'
    div.textContent = text
    listEl.appendChild(div)
  }
}
function render(items: string[]) {
  listEl.innerHTML = ''
  for (const text of items) {
    const a = document.createElement('a')
    a.className = 'item'
    a.href = 'https://github.com/syloe1'
    a.target = '_blank'
    a.textContent = text
    listEl.appendChild(a)
  }
}

// 打开弹窗：显示遮罩 + 渲染全部 + 自动聚焦输入框
function openModal() {
  mask.style.display = 'flex'
  render(list)
  Render()
  input.value = ''
  input.focus()
}

// 关闭弹窗
function closeModal() {
  mask.style.display = 'none'
}

// 点击搜索按钮打开
trigger.addEventListener('click', openModal)

// 点击遮罩空白关闭（点面板内部不会关）
mask.addEventListener('click', (e) => {
  if (e.target === mask) {
    closeModal()
  }
})

// 输入过滤
input.addEventListener('input', () => {
  const kw = input.value.trim().toLowerCase()
  const filtered = list.filter(x => x.toLowerCase().includes(kw))
  render(filtered)
})

tabBtns.forEach(btn => { 
  btn.addEventListener('click', () => { 
    tabBtns.forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    currentType = btn.dataset.type!
    Render()
  })
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal()
})
