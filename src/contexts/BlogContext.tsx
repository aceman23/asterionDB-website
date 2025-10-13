import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  category: string;
  publishedDate: string;
  featured: boolean;
  imageUrl?: string;
  tags: string[];
  status: 'draft' | 'published';
}

interface BlogContextType {
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id'>) => void;
  updatePost: (id: string, post: Partial<BlogPost>) => void;
  deletePost: (id: string) => void;
  getPost: (slug: string) => BlogPost | undefined;
  getFeaturedPosts: () => BlogPost[];
  getPublishedPosts: () => BlogPost[];
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

const initialPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Evolution of Zero-Trust Architecture',
    slug: 'evolution-zero-trust',
    content: `# The Evolution of Zero-Trust Architecture

Zero-Trust security has evolved from a concept to a necessity in today's threat landscape. Traditional perimeter-based security models are failing as hackers find new ways to breach networks and access sensitive data.

## The Problem with Traditional Security

Traditional security models operate on the assumption that everything inside the network perimeter is safe. This "trust but verify" approach has proven inadequate as cyber threats have evolved.

### Key Issues:
- **Perimeter-based thinking**: Once inside, attackers have broad access
- **Static security policies**: Rules that don't adapt to changing threats  
- **File system vulnerabilities**: Critical data exposed in discoverable locations
- **Multiple attack vectors**: Numerous entry points across different systems

## AsterionDB's Revolutionary Approach

AsterionDB doesn't just implement Zero-Trust – we eliminate the attack vectors that traditional approaches try to protect against. By moving all user data files out of the file system and into the database, we remove what hackers are looking for.

### Core Benefits:
- **No discoverable assets**: Hackers find no files to compromise
- **Single security perimeter**: All data protected within the database
- **Granular access control**: Every data request filtered through business logic
- **Real-time threat detection**: Immediate alerts on suspicious patterns

## The Future of Security

The future belongs to architectures that eliminate risk rather than just managing it. AsterionDB represents this evolution – a security model where the traditional attack surface simply doesn't exist.

Ready to experience the next generation of data security? Contact our team to see how AsterionDB can transform your organization's security posture.`,
    excerpt: 'How AsterionDB is pioneering the next generation of zero-trust security by eliminating traditional attack vectors entirely.',
    author: 'Security Team',
    category: 'Security',
    publishedDate: '2025-03-15',
    featured: true,
    imageUrl: '/blog/zero-trust-evolution.jpg',
    tags: ['Zero-Trust', 'Security', 'Architecture'],
    status: 'published'
  },
  {
    id: '2',
    title: 'HIPAA Compliance Made Simple',
    slug: 'hipaa-compliance-simple',
    content: `# HIPAA Compliance Made Simple with AsterionDB

Healthcare organizations face increasing pressure to protect patient data while maintaining efficient operations. HIPAA compliance doesn't have to be complicated when you have the right architecture.

## The Challenge of Healthcare Data

Healthcare organizations manage diverse data types that must be protected under HIPAA:

- **Medical images**: DICOM files, X-rays, MRIs, CT scans
- **Patient records**: Demographics, medical history, treatment plans
- **Laboratory results**: Test results, pathology reports
- **Administrative data**: Insurance information, billing records

Traditional approaches scatter this data across multiple systems, creating compliance challenges and security gaps.

## AsterionDB's Healthcare Solution

### Unified Data Management
By consolidating all healthcare data types within the Oracle Database, AsterionDB provides:

- **Single compliance boundary**: All protected health information (PHI) in one secure location
- **Native data relationships**: Patient data never becomes detached from medical images
- **Comprehensive audit trails**: Complete visibility into data access and modifications
- **Granular access controls**: Role-based permissions at the data element level

### DICOM and Medical Imaging
AsterionDB provides native support for medical imaging standards:

- **DICOM compliance**: Full support for medical imaging standards
- **Integrated viewing**: Medical images accessible alongside patient records
- **Metadata preservation**: All image metadata maintained within the database
- **Performance optimization**: Fast retrieval of large medical images

## Simplified Compliance Workflow

1. **Centralized PHI**: All patient data consolidated in secure database
2. **Automated audit logs**: Every access automatically tracked and logged
3. **Role-based access**: Healthcare staff see only what they need
4. **Breach prevention**: No discoverable files for attackers to find

## Real-World Benefits

Healthcare organizations using AsterionDB report:
- 70% reduction in compliance audit time
- Elimination of data breach incidents
- Improved staff productivity with faster data access
- Significant cost savings on compliance management

Transform your healthcare data security today. Contact us to see how AsterionDB can simplify your HIPAA compliance while enhancing patient care.`,
    excerpt: 'Discover how consolidating medical records and DICOM images in the database streamlines HIPAA compliance.',
    author: 'Healthcare Team',
    category: 'Healthcare',
    publishedDate: '2025-06-10',
    featured: false,
    imageUrl: '/blog/hipaa-compliance.jpg',
    tags: ['HIPAA', 'Healthcare', 'Compliance', 'DICOM'],
    status: 'published'
  },
  {
    id: '3',
    title: 'Converged Computing: The Future is Now',
    slug: 'converged-computing-future',
    content: `# Converged Computing: The Future is Now

The traditional approach of separating data, applications, and infrastructure is giving way to a new paradigm: converged computing. This evolution promises to simplify IT architectures while dramatically improving security and performance.

## What is Converged Computing?

Converged computing brings together traditionally separate IT components into a unified, integrated system. Rather than managing discrete silos of:

- **Structured data** (relational databases)
- **Unstructured data** (file systems, object storage)
- **Application logic** (middle-tier servers)
- **Business rules** (scattered across applications)

Converged computing unifies these elements into a single, cohesive architecture.

## The Problems with Traditional Architectures

### Complexity and Fragmentation
- Multiple systems require separate management, monitoring, and security
- Data synchronization challenges between different storage types
- Complex integration patterns that are difficult to maintain
- Inconsistent security policies across different components

### Security Vulnerabilities
- Multiple attack surfaces across different systems
- File system vulnerabilities that hackers can easily exploit
- Inconsistent access controls between systems
- Data exposure during inter-system transfers

### Operational Overhead
- High maintenance costs from managing diverse technologies
- Complex backup and disaster recovery procedures
- Difficult compliance auditing across multiple systems
- Skills requirements across different technology stacks

## AsterionDB's Converged Approach

### Unified Data Layer
AsterionDB consolidates all data types within the Oracle Database:
- **Structured data**: Traditional relational data with ACID properties
- **Unstructured data**: Documents, images, videos stored as BLOBs
- **Business logic**: Stored procedures and functions within the database
- **Application intelligence**: Smart data processing at the data layer

### Benefits of Convergence

#### Security
- Single security perimeter to protect and monitor
- Consistent access controls across all data types
- Elimination of file system attack vectors
- Granular permissions through database security

#### Performance  
- Reduced data movement between systems
- Native processing of complex data relationships
- Optimized query performance across all data types
- Intelligent caching and storage optimization

#### Simplicity
- Single system to manage, monitor, and maintain
- Unified backup and disaster recovery
- Consistent development and deployment patterns
- Reduced skills requirements and training

## Industry Transformation

Leading organizations are already embracing converged computing:

### Government & Defense
- Classified data protection with unified security controls
- Simplified compliance with federal security frameworks
- Reduced attack surface for critical national security systems

### Healthcare
- Unified patient records with integrated medical imaging
- Simplified HIPAA compliance through data consolidation
- Improved patient care through comprehensive data access

### Financial Services
- Integrated transaction processing with document management
- Enhanced fraud detection through data correlation
- Simplified regulatory reporting and compliance

## The Path Forward

The transition to converged computing doesn't require a complete infrastructure overhaul. Organizations can:

1. **Start small**: Begin with a single use case or department
2. **Prove value**: Demonstrate security and operational benefits
3. **Scale gradually**: Expand to additional systems and data types
4. **Achieve transformation**: Realize full converged computing benefits

## Why Now?

Several technology trends are converging to make this the ideal time for architectural transformation:

- **Cloud adoption**: Simplified deployment and scaling options
- **Advanced databases**: Mature support for diverse data types
- **Security requirements**: Increasing pressure to eliminate vulnerabilities
- **Operational costs**: Need to reduce IT complexity and overhead

## Conclusion

Converged computing isn't just a technological evolution – it's a fundamental reimagining of how IT systems should work. By bringing together data, logic, and intelligence into a unified platform, organizations can achieve better security, improved performance, and reduced complexity.

The future of IT is converged, and with AsterionDB, that future is available today.

Ready to transform your IT architecture? Contact our team to explore how converged computing can benefit your organization.`,
    excerpt: 'Understanding how data convergence eliminates complexity while enhancing security and performance.',
    author: 'Technical Team',
    category: 'Technology',
    publishedDate: '2025-09-05',
    featured: false,
    imageUrl: '/blog/converged-computing.jpg',
    tags: ['Converged Computing', 'Architecture', 'Technology', 'Innovation'],
    status: 'published'
  }
];

export const BlogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);

  const addPost = (post: Omit<BlogPost, 'id'>) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const updatePost = (id: string, updatedPost: Partial<BlogPost>) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? { ...post, ...updatedPost } : post
      )
    );
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  const getPost = (slug: string): BlogPost | undefined => {
    return posts.find(post => post.slug === slug && post.status === 'published');
  };

  const getFeaturedPosts = (): BlogPost[] => {
    return posts.filter(post => post.featured && post.status === 'published');
  };

  const getPublishedPosts = (): BlogPost[] => {
    return posts.filter(post => post.status === 'published').sort(
      (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
  };

  const value: BlogContextType = {
    posts,
    addPost,
    updatePost,
    deletePost,
    getPost,
    getFeaturedPosts,
    getPublishedPosts,
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
};