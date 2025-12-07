export interface Project {
    id: string;
    title:string;
    description:string;
    image?:string;
    technologies:string[];
    liveUrl?:string;
    githubUrl?:string;
}

export interface Skill {
    name:string;
    level: 'beginner' | 'intermediate' | 'advanced';
    category: 'frontend' | 'backend' | 'fullstack';
}

export interface ConntactFormData {
    name:string;
    email:string;
    message:string;
}