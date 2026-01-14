export interface Section {
  id: string;
  title: string;
  content?: string;
  subsections?: Subsection[];
  tables?: TableData[];
}

export interface Subsection {
  title: string;
  content: string | string[]; // Can be a paragraph or a list of items
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
