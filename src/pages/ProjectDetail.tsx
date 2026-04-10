import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const projectsData: Record<string, any> = {
  '01': {
    title: 'Digital Senses',
    category: 'Interaction Design',
    year: '2026',
    client: 'Personal Project',
    role: 'Lead Designer / Creative Coder',
    tools: 'Processing, Blender, After Effects',
    description: 'Digital Senses는 생물학적 감각과 디지털 데이터의 접점을 탐구하는 프로젝트입니다. 이 작업은 생성적 시각화를 통해 보이지 않는 감각 데이터를 디지털 지형으로 변환하여, 사용자가 데이터를 시각적으로 "느낄 수 있게" 설계되었습니다.',
    challenge: '가장 큰 도전은 추상적인 감각 데이터를 시각적인 아름다움과 데이터의 정확성 사이에서 균형을 맞추는 것이었습니다. 이를 위해 수백 번의 파티클 시뮬레이션을 거쳤습니다.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800'
  },
  '02': {
    title: 'Geometric Flow',
    category: 'Graphic Design',
    year: '2025',
    client: 'Design Studio',
    role: 'Graphic Designer',
    tools: 'Illustrator, Photoshop',
    description: 'Geometric Flow는 기하학적 형태의 유동성을 탐구하는 그래픽 시리즈입니다. 엄격한 그리드 시스템 안에서 자유로운 형태의 움직임을 구현했습니다.',
    challenge: '그리드의 제약 속에서 어떻게 자연스러운 유동성을 표현할 것인가가 핵심이었습니다.',
    image: 'https://images.unsplash.com/photo-1614850523296-e8c041de4398?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&q=80&w=800'
  },
  '03': {
    title: 'Aura of Light',
    category: '3D Art',
    year: '2026',
    client: 'Exhibition',
    role: '3D Artist',
    tools: 'Blender, Cycles, Octane',
    description: '빛의 오라(Aura)를 3D 공간에 시각화한 작업입니다. 빛의 산란과 굴절을 통해 비물질적인 존재감을 표현했습니다.',
    challenge: '빛의 미묘한 계조를 디지털 환경에서 완벽하게 재현하는 것이 기술적인 난제였습니다.',
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800'
  },
  '04': {
    title: 'Tech Narrative',
    category: 'Motion',
    year: '2024',
    client: 'Tech Brand',
    role: 'Motion Designer',
    tools: 'After Effects, Cinema 4D',
    description: '기술의 진보와 인간의 서사를 결합한 모션 그래픽 프로젝트입니다.',
    challenge: '복잡한 기술적 개념을 직관적인 스토리라인으로 변환하는 과정이 필요했습니다.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
  },
  '05': {
    title: 'Minimalist Void',
    category: 'Design Study',
    year: '2026',
    client: 'Personal Study',
    role: 'Researcher / Designer',
    tools: 'Figma, Principle',
    description: '여백의 미를 극대화한 미니멀리즘 디자인 연구입니다.',
    challenge: '최소한의 요소만으로 충분한 정보를 전달하고 감정을 이끌어내는 것이 목표였습니다.',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800'
  },
  '06': {
    title: 'Future Pulse',
    category: 'Digital Craft',
    year: '2025',
    client: 'Digital Gallery',
    role: 'Digital Craftsman',
    tools: 'p5.js, WebGL',
    description: '미래의 리듬을 디지털 공예의 관점에서 해석한 인터랙티브 작업입니다.',
    challenge: '실시간 반응성과 시각적 밀도 사이의 최적화를 달성하는 것이 중요했습니다.',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1920',
    processImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
  }
};

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData[id || '01'] || projectsData['01'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) return <div style={{ padding: '10rem', textAlign: 'center' }}>Project not found.</div>;

  return (
    <div className="project-detail reveal-on-scroll active" style={{ paddingBottom: '15rem' }}>
      {/* 1. Hero Image */}
      <section style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', height: '80vh', overflow: 'hidden', marginBottom: '8rem' }}>
        <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </section>

      <div className="content">
        {/* 2. Header Info */}
        <header style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem', marginBottom: '10rem' }}>
          <div>
            <h1 style={{ fontSize: '5rem', fontFamily: 'var(--font-display)', marginBottom: '2rem', lineHeight: '1' }}>{project.title}</h1>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>{project.description}</p>
          </div>
          <div style={{ borderLeft: '1px solid #eee', paddingLeft: '3rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>Role</h4>
              <p style={{ fontSize: '0.9rem' }}>{project.role}</p>
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>Tools</h4>
              <p style={{ fontSize: '0.9rem' }}>{project.tools}</p>
            </div>
            <div>
              <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>Year</h4>
              <p style={{ fontSize: '0.9rem' }}>{project.year}</p>
            </div>
          </div>
        </header>

        {/* 3. Deep Dive Section */}
        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <img src={project.processImage} alt="Process" style={{ width: '100%', boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }} />
          <div>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', marginBottom: '2rem' }}>The Challenge</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '2', color: 'var(--text-secondary)' }}>{project.challenge}</p>
          </div>
        </section>

        {/* 4. Back Link */}
        <div style={{ marginTop: '15rem', textAlign: 'center' }}>
          <Link to="/gallery" style={{ fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '10px' }}>
            &larr; Back to Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
