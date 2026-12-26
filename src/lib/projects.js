import train from '../images/projects/travel.webp';
import law from '../images/posts/fazhiyun-rag-pipeline.webp';
import camera from '../images/posts/ds-vision-skill.webp';
import campus from '../images/projects/campus.webp';
import robot from '../images/projects/robot.webp';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const github = 'https://github.com/Sorwcyra';

export const projects = [
  {
    id: 'travelagent',
    title: '行迹 TravelAgent',
    category: '旅行规划助手',
    cover: train.src,
    tags: ['LangGraph', 'FastAPI', 'React', '高德地图'],
    summary: '说好两个人去成都，临出发又多了一位朋友。只要告诉行迹新的人数和预算，它就会沿用之前的天数和偏好，重新安排每天的路线和花费。',
    detail: '规划时，程序会核对通勤时间、重复景点和总预算。遇到不合理的路线，每天最多重排一次，查不到的路段会标出来。',
    links: [{ label: '查看源码', href: `${github}/TravelAgent` }],
  },
  {
    id: 'fazhiyun',
    title: '法智云',
    category: '法律知识问答',
    cover: law.src,
    tags: ['RAG', 'Qdrant', 'FastAPI', 'LoRA'],
    summary: '问一条法规时，我希望能点回原文核对。法智云按法律条文切分文档，结合关键词和向量检索找出相关段落，重排后再生成带出处的回答。',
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
    summary: '把报错截图交给纯文本模型时，它往往只能看到文件名。我做了一个 Skill，先把截图转成文字和结构化描述，再交给模型分析。配套插件支持直接粘贴图片。',
    links: [
      { label: 'Skill 源码', href: `${github}/ds-vision-skill` },
      { label: '插件源码', href: `${github}/ds-vision-plugin` },
      { label: '设计取舍', href: `${base}/posts/ds-vision-skill/` },
    ],
  },
  {
    id: 'yantu',
    title: '研途智策',
    category: '考研择校与备考',
    cover: campus.src,
    tags: ['多智能体', '低代码', '中国移动杯二等奖'],
    summary: '我们三人用低代码平台搭了四个智能体，分工处理择校、备考和复试问题。遇到分数线，择校顾问会先查数据库，让每条推荐都能追溯到具体年份和院校记录。',
    links: [{ label: '参赛经历', href: `${base}/about/#competition` }],
  },
  {
    id: 'smart-patrol-system',
    title: '仓储智能巡逻系统',
    category: '机器人与物联网',
    cover: robot.src,
    tags: ['ROS', 'MQTT', 'FastAPI', 'Vue'],
    summary: '在后台画好巡逻路线、下发任务，松灵小车就能按路线巡逻。车端通过 MQTT 回传状态，值班人员可以查看实时位置、收到异常告警，也能回看历史轨迹。',
    links: [{ label: '项目仓库', href: 'https://gitee.com/gggxxxbbb/smart-patrol-system' }],
  },
];
