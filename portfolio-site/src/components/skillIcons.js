import {
  SiPytorch, SiScikitlearn, SiPython, SiPandas, SiNumpy, SiMysql, SiPostgresql, SiMongodb,
  SiReact, SiDjango, SiSpringboot, SiGit, SiGithub, SiJupyter, SiFfmpeg, SiVercel, SiCanva,
  SiC, SiCplusplus,
} from 'react-icons/si'
import { FaJava, FaAws, FaFileExcel } from 'react-icons/fa6'
import { TbSql } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'
import {
  TreeDeciduous, Repeat2, Flower2, MessageSquareText, AudioLines, Gauge, BrainCircuit, Bot,
  SquareTerminal, Workflow, Mic, AudioWaveform, Activity, GitMerge, ScanSearch, ChartLine,
  ChartScatter, ChartBar, Binary, Boxes, Database, Layers, Sparkles,
} from 'lucide-react'

// Brand logos use their brand colour; concepts without a logo get a matching line icon.
export const SKILL_ICONS = {
  'PyTorch': [SiPytorch, '#EE4C2C'],
  'Scikit-learn': [SiScikitlearn, '#F7931E'],
  'XGBoost': [TreeDeciduous, '#2E7D32'],
  'LSTM': [Repeat2, '#6B4A3A'],
  'Federated Learning (Flower)': [Flower2, '#C2185B'],
  'NLP': [MessageSquareText, '#5E35B1'],
  'Speech / TTS': [AudioLines, '#00897B'],
  'Model Evaluation': [Gauge, '#6B4A3A'],
  'LLMs': [BrainCircuit, '#7B1FA2'],
  'AI Agents': [Bot, '#1565C0'],
  'Prompt Engineering': [SquareTerminal, '#362618'],
  'n8n Automation': [Workflow, '#EA4B71'],
  'WhisperX': [Mic, '#10A37F'],
  'HiFi-GAN': [AudioWaveform, '#00897B'],
  'FastPitch': [Activity, '#76B900'],
  'Pandas': [SiPandas, '#150458'],
  'NumPy': [SiNumpy, '#4DABCF'],
  'ETL & Data Pipelines': [GitMerge, '#E65100'],
  'EDA': [ScanSearch, '#1565C0'],
  'Matplotlib': [ChartLine, '#11557C'],
  'Seaborn': [ChartScatter, '#4C72B0'],
  'Power BI': [ChartBar, '#E8A400'],
  'Excel': [FaFileExcel, '#217346'],
  'Python': [SiPython, '#3776AB'],
  'SQL': [TbSql, '#00758F'],
  'Java': [FaJava, '#E76F00'],
  'C': [SiC, '#5C6BC0'],
  'C++': [SiCplusplus, '#00599C'],
  'DSA': [Binary, '#362618'],
  'OOP': [Boxes, '#6B4A3A'],
  'DBMS': [Database, '#00758F'],
  'React': [SiReact, '#149ECA'],
  'MERN': [Layers, '#47A248'],
  'Django': [SiDjango, '#0C4B33'],
  'Spring Boot': [SiSpringboot, '#6DB33F'],
  'PostgreSQL': [SiPostgresql, '#4169E1'],
  'MySQL': [SiMysql, '#4479A1'],
  'MongoDB': [SiMongodb, '#47A248'],
  'AWS': [FaAws, '#FF9900'],
  'Git': [SiGit, '#F05032'],
  'GitHub': [SiGithub, '#181717'],
  'Jupyter': [SiJupyter, '#F37626'],
  'VS Code': [VscVscode, '#007ACC'],
  'FFmpeg': [SiFfmpeg, '#007808'],
  'Vercel': [SiVercel, '#000000'],
  'Canva': [SiCanva, '#00C4CC'],
}

export const FALLBACK_ICON = [Sparkles, '#6B4A3A']
