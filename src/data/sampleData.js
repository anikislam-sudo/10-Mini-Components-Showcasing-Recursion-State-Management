export const commentsData = [
  {
    id: 1,
    author: "John Doe",
    content: "This is a great post! I really enjoyed reading it.",
    timestamp: "2 hours ago",
    replies: [
      {
        id: 2,
        author: "Jane Smith",
        content: "I agree! The examples were particularly helpful.",
        timestamp: "1 hour ago",
        replies: [
          {
            id: 3,
            author: "Mike Johnson",
            content: "Yes, especially the part about recursion.",
            timestamp: "30 minutes ago",
            replies: [],
          },
        ],
      },
      {
        id: 4,
        author: "Sarah Wilson",
        content: "Thanks for sharing this!",
        timestamp: "45 minutes ago",
        replies: [],
      },
    ],
  },
  {
    id: 5,
    author: "Alex Brown",
    content: "Could you elaborate more on the implementation details?",
    timestamp: "3 hours ago",
    replies: [
      {
        id: 6,
        author: "John Doe",
        content: "Sure! I'll add more details in a follow-up post.",
        timestamp: "2 hours ago",
        replies: [],
      },
    ],
  },
];

export const accordionData = [
  {
    id: 1,
    title: "Frontend Development",
    content: "Learn about modern frontend technologies and frameworks.",
    children: [
      {
        id: 2,
        title: "React",
        content: "A JavaScript library for building user interfaces.",
        children: [
          {
            id: 3,
            title: "Hooks",
            content:
              "useState, useEffect, and custom hooks for state management.",
            children: [],
          },
          {
            id: 4,
            title: "Components",
            content: "Functional and class components, props, and composition.",
            children: [],
          },
        ],
      },
      {
        id: 5,
        title: "Vue.js",
        content: "The progressive JavaScript framework.",
        children: [],
      },
    ],
  },
  {
    id: 6,
    title: "Backend Development",
    content: "Server-side programming and databases.",
    children: [
      {
        id: 7,
        title: "Node.js",
        content: "JavaScript runtime for server-side development.",
        children: [],
      },
    ],
  },
];

export const menuData = [
  {
    id: 1,
    title: "Dashboard",
    icon: "📊",
    children: [
      { id: 2, title: "Analytics", icon: "📈", children: [] },
      { id: 3, title: "Reports", icon: "📋", children: [] },
    ],
  },
  {
    id: 4,
    title: "Users",
    icon: "👥",
    children: [
      { id: 5, title: "All Users", icon: "👤", children: [] },
      {
        id: 6,
        title: "Roles",
        icon: "🎭",
        children: [
          { id: 7, title: "Admin", icon: "👑", children: [] },
          { id: 8, title: "Editor", icon: "✏️", children: [] },
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Settings",
    icon: "⚙️",
    children: [
      { id: 10, title: "General", icon: "🔧", children: [] },
      { id: 11, title: "Security", icon: "🔒", children: [] },
    ],
  },
];

export const sampleJson = {
  user: {
    id: 123,
    name: "John Doe",
    email: "john@example.com",
    preferences: {
      theme: "dark",
      notifications: {
        email: true,
        push: false,
        sms: true,
      },
    },
    posts: [
      { id: 1, title: "First Post", published: true },
      { id: 2, title: "Draft Post", published: false },
    ],
    tags: ["developer", "react", "javascript"],
  },
  settings: {
    version: "1.0.0",
    features: ["comments", "likes", "shares"],
  },
};

export const initialList = [
  { id: 1, text: "Learn React" },
  { id: 2, text: "Build Components" },
  { id: 3, text: "Master Hooks" },
  { id: 4, text: "State Management" },
  { id: 5, text: "Deploy Application" },
];

export const binaryTreeData = {
  value: 50,
  left: {
    value: 30,
    left: {
      value: 20,
      left: null,
      right: null,
    },
    right: {
      value: 40,
      left: null,
      right: null,
    },
  },
  right: {
    value: 70,
    left: {
      value: 60,
      left: null,
      right: null,
    },
    right: {
      value: 80,
      left: null,
      right: null,
    },
  },
};

export const categoriesData = [
  {
    id: 1,
    name: "Electronics",
    children: [
      {
        id: 2,
        name: "Computers",
        children: [
          { id: 3, name: "Laptops", children: [] },
          { id: 4, name: "Desktops", children: [] },
        ],
      },
      {
        id: 5,
        name: "Mobile",
        children: [
          { id: 6, name: "Smartphones", children: [] },
          { id: 7, name: "Tablets", children: [] },
        ],
      },
    ],
  },
  {
    id: 8,
    name: "Clothing",
    children: [
      { id: 9, name: "Men", children: [] },
      { id: 10, name: "Women", children: [] },
    ],
  },
];

export const initialMindMap = {
  id: 1,
  text: "Project Ideas",
  children: [
    {
      id: 2,
      text: "Web Apps",
      children: [
        { id: 3, text: "Todo App", children: [] },
        { id: 4, text: "Blog Platform", children: [] },
      ],
    },
    {
      id: 5,
      text: "Mobile Apps",
      children: [],
    },
  ],
};

export const tabsData = [
  {
    id: 1,
    label: "Overview",
    content: "Welcome to the main overview section.",
    children: [
      {
        id: 2,
        label: "Statistics",
        content: "View detailed statistics and metrics.",
        children: [],
      },
      {
        id: 3,
        label: "Summary",
        content: "Quick summary of key information.",
        children: [],
      },
    ],
  },
  {
    id: 4,
    label: "Advanced",
    content: "Advanced configuration options.",
    children: [
      {
        id: 5,
        label: "Settings",
        content: "Detailed settings configuration.",
        children: [
          {
            id: 6,
            label: "Security",
            content: "Security-related settings.",
            children: [],
          },
        ],
      },
    ],
  },
];

export const initialFormFields = [
  {
    id: 1,
    type: "text",
    label: "Full Name",
    required: true,
    children: [],
  },
  {
    id: 2,
    type: "email",
    label: "Email Address",
    required: true,
    children: [],
  },
  {
    id: 3,
    type: "select",
    label: "Account Type",
    options: ["Personal", "Business"],
    children: [
      {
        id: 4,
        type: "text",
        label: "Company Name",
        condition: "Business",
        children: [
          {
            id: 5,
            type: "number",
            label: "Number of Employees",
            children: [],
          },
        ],
      },
    ],
  },
];

export const initialListV2 = [
  { id: 1, text: "Learn React", status: "todo" },
  { id: 2, text: "Practice CSS", status: "inProgress" },
  { id: 3, text: "Build a project", status: "done" },
];
