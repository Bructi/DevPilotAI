import { useParams, useNavigate } from 'react-router-dom';
import TeamWhiteboard from '../components/team/TeamWhiteboard';
import { ArrowLeft } from 'lucide-react';

export default function WhiteboardFullscreenPage() {
  const { teamId } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 9999, background: 'var(--bg-primary)' }}>
      <div style={{ position: 'absolute', top: 10, left: 12, zIndex: 20 }}>
        <button 
          onClick={() => navigate('/teams')} 
          className="btn btn-secondary btn-sm"
          style={{ gap: 6 }}
        >
          <ArrowLeft size={14} /> Exit
        </button>
      </div>
      <TeamWhiteboard team={{ id: teamId }} fullscreen={true} />
    </div>
  );
}
