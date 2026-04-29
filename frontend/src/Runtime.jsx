import React from 'react';

const Runtime = ({ schema }) => {
    if (!schema) return null;

    return (
        <div style={{ border: '2px solid #3b82f6', borderRadius: '12px', padding: '20px', backgroundColor: '#f8fafc', minHeight: '300px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px' }}>
                <h4 style={{ margin: 0, color: '#1e293b' }}>{schema.app_name}</h4>
                <span style={{ fontSize: '0.7rem', backgroundColor: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '99px' }}>STATUS: EXECUTABLE</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {schema.ui?.pages?.[0]?.components?.map((comp, idx) => (
                    <div key={idx} style={{ padding: '12px', background: '#fff', borderRadius: '6px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                        <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 'bold', marginBottom: '4px' }}>COMPONENT: {comp.type}</div>
                        
                        {comp.type === 'Header' && <h5 style={{ margin: 0 }}>{comp.props?.text}</h5>}
                        {comp.type === 'Button' && <button style={{ width: '100%', padding: '8px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px' }}>{comp.props?.label}</button>}
                        {comp.type === 'DataTable' && (
                            <div style={{ border: '1px solid #e2e8f0' }}>
                                <div style={{ height: '20px', background: '#f1f5f9' }}></div>
                                <div style={{ height: '20px', background: '#fff' }}></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Runtime;