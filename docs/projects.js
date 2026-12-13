// Repository and workspace manifests reviewed on 2026-12-13.
const sources = [
  [
    "rust-lang/rustlings",
    "main/Cargo.toml"
  ],
  [
    "sharkdp/fd",
    "master/Cargo.toml"
  ],
  [
    "BurntSushi/ripgrep",
    "master/Cargo.toml"
  ],
  [
    "sharkdp/bat",
    "master/Cargo.toml"
  ],
  [
    "tokio-rs/axum",
    "main/axum/Cargo.toml"
  ],
  [
    "tokio-rs/mini-redis",
    "master/Cargo.toml"
  ],
  [
    "clap-rs/clap",
    "main/Cargo.toml"
  ],
  [
    "serde-rs/json",
    "master/Cargo.toml"
  ],
  [
    "XAMPPRocky/tokei",
    "master/Cargo.toml"
  ],
  [
    "ratatui/ratatui",
    "main/Cargo.toml"
  ],
  [
    "seanmonstar/reqwest",
    "master/Cargo.toml"
  ],
  [
    "rust-lang/mdBook",
    "main/Cargo.toml"
  ],
  [
    "rayon-rs/rayon",
    "main/Cargo.toml"
  ],
  [
    "transact-rs/sqlx",
    "main/Cargo.toml"
  ],
  [
    "bevyengine/bevy",
    "main/crates/bevy_internal/Cargo.toml"
  ],
  [
    "pola-rs/polars",
    "main/Cargo.toml"
  ],
  [
    "ajeetdsouza/zoxide",
    "main/Cargo.toml"
  ],
  [
    "yewstack/yew",
    "master/Cargo.toml"
  ],
  [
    "emilk/egui",
    "main/Cargo.toml"
  ],
  [
    "ClementTsang/bottom",
    "main/Cargo.toml"
  ],
  [
    "tokio-rs/tokio",
    "master/tokio/Cargo.toml"
  ]
]
export const levels=['入门','进阶','挑战']
export const scenes=['语言基础','命令行工具','Web 开发','异步与并发','数据处理','图形与交互']
export const sceneIcon=['code','terminal','globe','layers','database','monitor']
export const projects=[]
function project(i,name,level,scene,hours,summary,tags,need,why,deps,setup,...tasks){
  const [repo,path]=sources[i]
  const url='https://github.com/'+repo
  const id=repo.split('/')[1].toLowerCase()
  const commands=setup.startsWith('!')?setup.substring(1):['cargo new trail-'+id,'cd trail-'+id,...setup.split('|').filter(Boolean).map(s=>'cargo add '+s),'cargo check'].join('\n')
  projects.push({i,id,name,level,scene,hours,summary,tags:tags.split(' '),need,why,
   deps:deps.split('|').map(pair=>pair.split(' ')),commands,tasks,repo,url,source:url+'/blob/'+path})
}
project(0,'Rustlings',0,0,5,'通过小练习掌握 Rust 语法与所有权机制。','所有权 借用 模式匹配','熟悉变量、函数和集合，能在终端运行命令即可。','你已经会编程，可以把时间花在读懂编译器提示上。先修复移动语义和借用错误，再用枚举、匹配与 Result 处理缺失值。','clap 解析练习命令|notify 监听文件修改|crossterm 驱动终端界面','!cargo install rustlings --locked\nrustlings init\ncd rustlings\nrustlings',
'在交互界面按 l 找到 variables 和 functions，修复练习并确认测试通过。','完成 move_semantics，写下一个改用引用就能避免克隆的例子。','完成 enums、options 和 error_handling 中各两题，用 match 或 ? 处理失败分支。')

project(2,'ripgrep',1,1,8,'实现一个支持正则表达式的命令行搜索工具。','正则表达式 文件操作 迭代器','会用 Result 传播错误，能处理字符串切片并遍历集合。','逐行搜索是练习借用和流式处理的好场景。先把匹配逻辑和文件读取分开，再对照 rg 看真实工具如何跳过无关目录。','grep 封装搜索组件|ignore 遍历与过滤目录|lexopt 解析命令行参数','regex ignore',
'从参数读取表达式和路径，用 BufReader 逐行搜索，打印文件名、行号和内容。','用 ignore 递归扫描测试目录，确认隐藏文件默认被跳过。','为无匹配、无效正则和中文内容各写一个测试，用 cargo test 验收。')

project(1,'fd',0,1,4,'构建一个快速、易用的命令行文件查找工具。','文件操作 迭代器 错误处理','了解函数、循环和基本的 Option 用法。','从文件名查找入手，能马上看到 Path 与字符串的区别。逐步加入扩展名筛选和错误提示，就有了一个可用于自己项目的工具。','ignore 递归遍历目录|regex 匹配路径|clap 定义参数','ignore|clap --features derive',
'读取根目录与文件名片段，列出名称匹配的文件路径。','增加 --ext 参数。运行 cargo run -- . main --ext rs，确认能找到 src/main.rs。','分别测试不存在的目录和空目录，前者给出错误并返回非零状态，后者正常结束。')

project(3,'bat',0,1,5,'给终端文件查看器加上行号和语法高亮。','文件操作 终端渲染 错误处理','理解 &str、String 和 Result，熟悉基本的文件读写。','把读取、处理、输出拆成三个步骤，能直接体会 Rust 如何用 Read 和 Write 抽象不同输入输出。','syntect 语法高亮|clap 处理选项|nu-ansi-term 控制终端样式','syntect|clap --features derive',
'实现按行读取文件并显示行号，用 cargo run -- src/main.rs 验证。','通过文件扩展名选取 syntect 语法规则，未知类型使用纯文本。','实现 --plain 关闭样式和行号，把输出写入 Vec<u8> 并断言与原文一致。')

project(5,'mini-redis',2,3,12,'用 Tokio 实现支持并发读写的内存键值服务。','异步编程 网络编程 并发控制','会使用 async/await、HashMap、Arc 和锁，理解 TCP 字节流。','Tokio 团队把 Redis 协议缩小到适合教学的范围。对照服务端与示例客户端跟踪一次请求，可看清异步任务和共享数据的边界。仅用于学习。','tokio 调度异步任务|bytes 管理网络缓冲区|tracing 记录请求','!git clone https://github.com/tokio-rs/mini-redis.git\ncd mini-redis\ncargo run --bin mini-redis-server',
'在第二个终端进入同一目录，执行 cargo run --example hello_world，确认能读取刚写入的值。','跟踪 SET 和 GET 的处理逻辑，写一条集成测试，让两个客户端读写同一个键。','为带过期时间的键增加测试，确认过期后返回空值，再运行 cargo test。')

project(4,'Axum',1,2,8,'用类型安全的路由搭建一个 REST API。','异步编程 HTTP 序列化','会写结构体，理解 Result、JSON、HTTP 状态码与 async/await。','提取器把路径参数、状态和 JSON 映射为 Rust 类型。写一个小型任务服务，就能观察类型检查和运行时校验各自处理哪些错误。','tower 组合服务与中间件|hyper 提供底层的HTTP支持|tokio 运行异步服务','axum|tokio --features full|serde --features derive',
'在 127.0.0.1:3000 启动服务，实现 GET /health，返回 200 和 ok。','使用 State 共享内存列表，实现 POST /tasks 和 GET /tasks，验证新增结果能被读出。','实现按 ID 查询，用测试验证未知 ID 返回 404、空标题返回 400。')

project(6,'Clap',0,1,3,'用派生宏把待办清单做成命令行应用。','命令行解析 派生宏 模式匹配','了解结构体、枚举和 match 的基本语法。','用类型声明命令和选项，能减少手写的参数校验。一个小型待办工具就能比较参数解析与业务逻辑各自的职责。','clap_builder 构建命令定义|clap_derive 生成解析代码','clap --features derive',
'用 Parser 和 Subcommand 实现 add 与 list，运行 cargo run -- --help 查看用法。','将 add 的内容逐行追加到本地 tasks.txt，用 list 显示编号和标题。','使用 try_parse_from 测试缺少标题、未知子命令和正常输入，确保 cargo test 通过。')

project(7,'Serde JSON',0,4,4,'读写 JSON 配置，处理缺失字段与格式错误。','序列化 错误处理 派生宏','会定义结构体，理解 Option 和 Result。','把动态 JSON 映射到静态类型，是从其他语言切换到 Rust 的好练习。通过对比 Value 和结构体，可以决定校验应放在哪一层。','serde_core 定义序列化接口|itoa 整数格式化|memchr 快速定位字节','serde --features derive|serde_json',
'定义含 name、port 和可选 description 的配置类型，解析一个 JSON 字符串。','用 serde 的 default 属性为缺失端口提供默认值，错误类型则返回带行号的提示。','序列化为格式化 JSON，再读回同一结构。用 assert_eq! 检验往返结果。')

project(8,'Tokei',1,4,6,'按语言汇总代码行、注释行和空白行。','迭代器 文件操作 并行计算','能使用集合、枚举、迭代器和 Result。','把文件统计转化为可合并的数据结构，能在同一个问题上比较串行和并行实现。先限定两种语言，避免一开始陷入完整语法解析。','ignore 过滤文件|rayon 并行处理|serde 导出统计值','ignore rayon',
'扫描 .rs 和 .py 文件，用扩展名分组，分别统计空白、整行注释与其他行。','用一个含 6 行的小样本测试边界，明确记录多行注释和内联注释的计数规则。','把每个文件的统计改为并行执行，验证总行数、分类结果与串行版完全相同。')

project(9,'Ratatui',1,5,7,'开发一个能用键盘操作的终端任务看板。','终端渲染 状态管理 事件处理','了解枚举、模式匹配和可变借用。','键盘事件、应用状态和视图更新可以各自独立测试。先在终端实现交互式界面，能把注意力集中在状态如何流动。','ratatui-core 提供布局与缓冲区|ratatui-widgets 提供组件|crossterm 处理终端输入','ratatui crossterm',
'使用 List 绘制三条任务，突出当前选中行。','用上下键切换，空格键切换完成状态，按 q 退出并恢复终端。','把事件更新提取为纯函数，测试空列表和首尾移动不会越界。')

project(10,'Reqwest',1,2,5,'编写可处理超时与错误响应的 HTTP 客户端。','HTTP 异步编程 序列化','理解 HTTP 请求与响应、Result、结构体和异步函数。','一个 JSON 客户端能让你区分网络失败、状态码异常和解析失败。复用 Client 后还可以研究连接池与超时策略。','hyper 支撑HTTP传输|tokio 运行异步任务|serde 映射响应字段','reqwest --features json|tokio --features full|serde --features derive',
'构建可复用的 Client 并设置超时与 User-Agent，读取 https://api.github.com/repos/rust-lang/rustlings 。','用结构体只接收 full_name 和 description，验证仓库全名正确。','使用 error_for_status 检查响应，分别测试 404 和非法 JSON，输出不同的错误提示。')

project(11,'mdBook',0,0,3,'把 Rust 练习笔记编译成可检索的电子书。','文档工程 测试 文件操作','会编写 Markdown，能在终端中切换目录。','把练习里的所有权错误和修复方案放进可测试的代码块，让学习笔记在后续修改中仍能通过编译。','pulldown-cmark 解析Markdown|handlebars 渲染模板|clap 处理命令','!cargo install mdbook --locked\nmdbook init trail-notes\ncd trail-notes\nmdbook serve',
'在 src/SUMMARY.md 中注册所有权和错误处理两章，分别创建对应的 Markdown 文件。','每章添加一个可运行的 Rust 示例，在浏览器中验证章节切换和检索。','停止预览，执行 mdbook test 和 mdbook build，确认示例通过且生成 book/index.html。')

project(12,'Rayon',1,3,5,'用并行迭代器加速批量数据处理。','并行计算 迭代器 并发控制','会使用 map、filter、fold 和闭包，理解不可变借用。','把相同计算分别写成串行与并行形式，能看清任务拆分开销何时会超过收益。类型系统会提醒你哪些数据不能直接共享。','rayon-core 调度线程池|either 表示两种可能的值','rayon',
'生成十万个 u64，统计所有偶数的平方和并记录耗时。','改用 par_iter 和并行求和，对 0、10 和十万个元素分别断言结果相同。','运行 cargo run --release 比较不同规模下的耗时，每组执行五次，记录中位数。')

project(13,'SQLx',1,4,8,'用 SQLite 为任务清单增加持久化存储。','SQL 异步编程 错误处理','掌握基础 SQL 和参数绑定，了解 async/await 与 Result。','先从运行时查询入手，可以独立观察连接池、行映射与事务的行为。将同一个任务模型从内存搬到 SQLite，便于比较存储层设计。','sqlx-core 管理连接池|sqlx-sqlite 提供SQLite驱动|sqlx-macros 生成查询代码','sqlx --features runtime-tokio,sqlite|tokio --features full',
'用 SqliteConnectOptions 创建本地数据库，建表保存任务 ID、标题和状态。','用 sqlx::query 和 bind 参数实现新增与查询，重启后读回任务。','在事务中插入两条数据后回滚，用集成测试断言记录总数未变。')

project(14,'Bevy',2,5,12,'用实体组件系统制作 2D 收集小游戏。','ECS 事件处理 状态管理','了解结构体、查询与可变借用，先按 Bevy 指南装好系统依赖。','把位置、速度、分数和输入拆开，可以直观看到系统如何通过组件查询共享数据。使用几何图形就能完成最小玩法。','bevy_ecs 组织实体与系统|bevy_input 处理输入|bevy_time 管理时间','bevy',
'生成一个玩家方块和五枚可收集的小圆点，绘制分数。','让方向键按帧间隔控制移动，限制玩家不能离开窗口。','碰到圆点时只计一次分，收集完五枚后显示完成，按 R 可清零重开。')

project(15,'Polars',2,4,10,'构建可重复运行的 CSV 数据分析流程。','数据分析 迭代器 并行计算','了解 CSV、分组聚合和缺失值，能阅读链式调用。','同一组数据可以用即时执行和延迟执行两种方式处理。先验证统计结果，再观察查询计划，能把性能优化建立在可测的结果上。','polars-core 定义数据框|polars-io 读写数据|polars-lazy 构建延迟查询','polars --features lazy,csv',
'准备一份含类别、日期、金额和一个空值的 CSV，读取并核对列类型。','明确空值规则，按类别汇总金额并降序排列，和手算的结果比较。','改成 LazyFrame，查看执行计划并收集结果，确认两种实现输出一致。')

project(16,'zoxide',1,1,6,'依据历史访问记录给常用目录排序。','文件操作 序列化 命令行解析','熟悉 HashMap、排序、路径操作和文件读写。','在命令之间保存状态，需要处理路径规范化、重复输入和数据格式。简化版目录索引能把这些问题放进一个可测的小工具。','clap 解析子命令|serde 映射历史记录|bincode 编解码二进制数据','clap --features derive|serde --features derive|serde_json',
'实现 add 路径，规范化已有目录的路径，将访问次数写到项目内的 JSON 文件。','实现 query 关键字，打印访问次数最多的匹配目录，平分时按路径排序。','为重复添加、重启后读取、没有匹配项各写一个测试。')

project(17,'Yew',2,2,10,'把 Rust 组件编译成浏览器里的交互应用。','WebAssembly 状态管理 事件处理','了解 HTML、闭包、move 和组件状态，使用 rustup 管理工具链。','通过一个待办页面观察回调如何捕获数据、组件何时重绘，以及 Rust 与浏览器之间如何传递事件。','wasm-bindgen 连接JavaScript环境|web-sys 访问浏览器接口|gloo 封装Web能力','!rustup target add wasm32-unknown-unknown\ncargo install trunk --locked\ncargo new trail-yew\ncd trail-yew\ncargo add yew --features csr',
'创建 index.html，在 head 内添加 <link data-trunk rel="rust">。用 yew::Renderer 渲染根组件并运行 trunk serve。','用 use_state 保存任务数组，实现添加、切换完成状态和删除操作。','按全部、未完成、已完成筛选，验证连续切换不会丢失原始列表，再运行 trunk build。')

project(18,'egui',1,5,6,'做一个能暂停和重置的桌面专注计时器。','状态管理 事件处理 时间处理','会用结构体组织状态，了解 Duration 与 Instant。','即时模式界面让你用一段普通 Rust 代码描述窗口。计时器又能说明为什么要把真实经过时间与渲染帧数分开。','eframe 托管桌面应用|epaint 绘制形状|emath 处理几何数据','eframe',
'用 eframe 启动窗口，显示 25:00 和开始、暂停、重置三个按钮。','用 Instant 计算经过时间，按需请求重绘，验证暂停后时间保持不变。','把倒计时计算提取成函数，测试超出时长时显示 00:00 且不会发生下溢。')

project(19,'bottom',2,5,10,'编写实时展示 CPU 和内存的终端仪表盘。','终端渲染 并发控制 事件处理','熟悉终端绘制、线程、通道与资源释放。','定时采样与键盘响应的节奏不同，适合练习如何把数据采集和界面更新分开。控制历史数据长度也能避免持续占用内存。','sysinfo 读取系统指标|ratatui 绘制图表|crossterm 处理键盘输入','sysinfo ratatui crossterm',
'每秒刷新一次系统信息，显示 CPU 使用率和内存用量。','用通道把样本交给界面，使用 VecDeque 保留最近 60 个点并画出趋势。','按空格暂停刷新、按 q 退出，确认终端设置恢复、采样线程结束。')

project(20,'Tokio',1,3,7,'搭建能同时处理多个连接的 TCP 回显服务。','异步编程 网络编程 并发控制','理解所有权、move 闭包和 Result，了解 TCP 读写。','从一个本地回显服务开始，可以清楚地观察 Future 何时暂停、任务为什么需要拥有自己的数据，以及如何处理断开连接。','mio 对接系统异步I/O|pin-project-lite 实现安全的字段投影|tokio-macros 提供异步入口宏','tokio --features full',
'用 TcpListener 监听 127.0.0.1:7878，回传客户端发来的字节，读到 EOF 时退出。','对每个连接使用 tokio::spawn，用两个并行本地客户端确认消息互不干扰。','用 timeout 设置读超时，用 #[tokio::test] 验证空闲连接会被释放。')

export const byId=Object.fromEntries(projects.map(p=>[p.id,p]))
export const tracks=[
 ['综合实战','综合运用命令行、Web 和并发','rustlings clap fd ripgrep tokio axum mini-redis'],
 ['命令行工具','开发能在终端日常使用的工具','rustlings clap fd bat ripgrep zoxide'],
 ['Web 开发','从 JSON 数据到前后端联调','rustlings json tokio reqwest axum sqlx yew'],
 ['异步与并发','并行数据处理与网络服务','rustlings fd rayon tokio mini-redis'],
 ['数据处理','读写、汇总、存储和分析数据','rustlings json tokei rayon sqlx polars'],
 ['图形与交互','从事件响应到可交互应用','rustlings clap ratatui egui bevy bottom']
]
export const resources=[
 ['rustup','安装 Rust 工具链','按系统选择安装方式，完成后在终端检查 rustc 和 cargo 的版本。','https://rustup.rs/','terminal'],
 ['The Rust Programming Language','官方 Rust 教程 · 英文','建议先读第 4 章所有权、第 9 章错误处理，再跟第 12 章写一个命令行项目。','https://doc.rust-lang.org/book/','book'],
 ['Rust 语言圣经','中文教程','对照熟悉的语法查阅借用、生命周期、Trait 和异步编程。','https://github.com/sunface/rust-course','book'],
 ['Rust by Example','可运行的 Rust 示例','改动一段示例，再看编译器反馈，适合边写项目边查语法。','https://doc.rust-lang.org/rust-by-example/','code'],
 ['The Cargo Book','项目与依赖管理','从创建项目开始，熟悉构建、运行、测试和 Cargo.toml 的写法。','https://doc.rust-lang.org/cargo/getting-started/first-steps.html','box'],
 ['Tokio Tutorial','异步编程教程','配合 mini-redis 学习任务调度、共享状态、通道和异步 I/O。','https://tokio.rs/tokio/tutorial','layers'],
 ['Awesome Rust','开源项目索引','按应用和库查找更多仓库。项目库也收录了 Tokio 团队等维护的补充示例。','https://github.com/rust-unofficial/awesome-rust','github'],
 ['Rustlings','练习环境配置','按官方指南安装、初始化并启动练习，遇到构建问题时查看安装选项。','https://rustlings.rust-lang.org/setup/','terminal'],
 ['Bevy Setup','图形开发环境','按系统准备链接器和图形依赖，再开始第一个 Bevy 项目。','https://bevy.org/learn/quick-start/getting-started/setup/','monitor']
]
