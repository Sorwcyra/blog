import train from '../images/projects/travel.webp';
import law from '../images/posts/fazhiyun-rag-pipeline.webp';
import camera from '../images/posts/ds-vision-skill.webp';
import robot from '../images/projects/robot.webp';
import desk from '../images/posts/hermes-agent-guide.webp';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const github = 'https://github.com/Sorwcyra';

export const projects = [
  {
    id: 'travelagent',
    title: '行迹 TravelAgent',
    category: '旅行规划助手',
    cover: train.src,
    tags: ['LangGraph', 'FastAPI', 'React', '高德地图'],
    summary: '输入目的地、天数、人数和预算，行迹会列出每天的路线和预计花费。行程有变，直接在对话里修改，其他偏好会保留。',
    detail: '系统会核对路程耗时、重复景点和总预算。遇到不合理的安排，每天最多重排一次，并标出需要核实的路段。',
    links: [{ label: '查看源码', href: `${github}/TravelAgent` }],
  },
  {
    id: 'fazhiyun',
    title: '法智云',
    category: '法律知识问答',
    cover: law.src,
    tags: ['RAG', 'Qdrant', 'FastAPI', 'LoRA'],
    summary: '查询法规或法律术语时，法智云会在回答中列出引用的条文，方便读者对照原文。',
    detail: '系统按法条拆分文档，用关键词和向量两种方式查找相关条文，再按相关性排序，选出回答问题的依据。',
    links: [
      { label: '查看源码', href: `${github}/fazhiyun` },
      { label: '检索设计', href: `${base}/posts/fazhiyun-rag-pipeline/` },
      { label: '微调笔记', href: `${base}/notes/law-llm-lora-finetune/` },
    ],
  },
  {
    id: 'ds-vision',
    title: 'DS Vision',
    category: '开源视觉工具',
    cover: camera.src,
    tags: ['ds-vision-skill', 'OCR', 'DeepSeek'],
    summary: 'DS Vision 提取截图、扫描件和 PDF 中的文字，描述图表和界面布局，让纯文本模型也能分析图片内容。',
    detail: '配套插件支持直接粘贴图片。处理长截图时，工具会先分段识别，再按原来的顺序拼接结果。',
    links: [
      { label: 'Skill 源码', href: `${github}/ds-vision-skill` },
      { label: '插件源码', href: `${github}/ds-vision-plugin` },
      { label: '设计取舍', href: `${base}/posts/ds-vision-skill/` },
    ],
  },
  {
    id: 'smart-patrol-system',
    title: '仓储智能巡逻系统',
    category: '机器人与物联网',
    cover: robot.src,
    tags: ['ROS', 'MQTT', 'FastAPI', 'Vue'],
    summary: '值班人员在后台设置仓库巡逻路线，下发任务后，可以实时查看小车的位置和运行状态，也能回看历史轨迹。',
    detail: '松灵小车通过 ROS 执行巡逻任务，通过 MQTT 接收指令、回传数据。后台检测到异常时会发出告警。',
    links: [{ label: '项目仓库', href: 'https://gitee.com/gggxxxbbb/smart-patrol-system' }],
  },
  {
    id: 'h5-game-agent',
    title: 'H5 游戏开发智能体',
    category: '毕业设计',
    status: '进行中',
    cover: desk.src,
    tags: ['LangGraph', 'H5', '代码生成', '自动修复'],
    summary: '研究如何根据游戏策划生成可运行的 H5 游戏，并在构建失败或运行报错时自动修复代码。',
    detail: '目前在设计任务拆分、运行检查和错误定位流程，明确每次修复后要检查的内容和停止条件。',
    links: [],
  },
];
