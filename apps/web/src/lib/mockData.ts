import {
  ThumbsUp, Beaker, Droplets, Filter, GitBranch, Target,
  View, Brain, Cpu, Globe
} from 'lucide-react'

export const mockExperiments = [
  { id: 1, name: 'PROTAC-linker-optimization-v1', status: 'Completed', progress: 100, startTime: '2023-10-26 10:00', endTime: '2023-10-26 18:00', bindingAffinity: -9.8, uniqueness: 0.92, saScore: 2.1, hits: 119 },
  { id: 2, name: 'Kinase-inhibitor-gen-alpha', status: 'In Progress', progress: 65, startTime: '2023-10-27 09:30', eta: '4 hours' },
  { id: 3, name: 'GPCR-agonist-diffusion-beta', status: 'In Progress', progress: 30, startTime: '2023-10-27 11:00', eta: '9 hours' },
  { id: 4, name: 'Antibody-sequence-design-v3', status: 'Queued', progress: 0, startTime: '-', eta: '-' },
  { id: 5, name: 'Solubility-predictor-training', status: 'Failed', progress: 45, startTime: '2023-10-25 14:00', endTime: '2023-10-25 16:30', bindingAffinity: -5.1, uniqueness: 0.65, saScore: 4.5, hits: 20 },
  { id: 6, name: 'PROTAC-run-v2-TL', status: 'Completed', progress: 100, startTime: '2023-10-28 11:00', endTime: '2023-10-28 19:00', bindingAffinity: -10.5, uniqueness: 0.88, saScore: 2.5, hits: 222 },
]

export const mockDatasets = [
  { id: 1, name: 'ChEMBL v33', type: 'Small Molecules', records: '2.3M', added: '2023-09-15' },
  { id: 2, name: 'PDB Structures (Filtered)', type: 'Protein Structures', records: '150K', added: '2023-09-20' },
  { id: 3, name: 'Internal HTS Screen - Project X', type: 'Assay Results', records: '55K', added: '2023-10-02' },
  { id: 4, name: 'Toxicity Database (Internal)', type: 'Tox Data', records: '1.2M', added: '2023-10-11' },
  { id: 5, name: 'PDK1 Actives (AID1798002)', type: 'Actives (SMILES)', records: '315', added: '2023-10-29' },
]

export const mockAvailableScoringComponents = [
  { id: 'qed', name: 'QED', icon: ThumbsUp, group: 'PhysChem' },
  { id: 'sa_score', name: 'SA Score', icon: Beaker, group: 'PhysChem' },
  { id: 'mol_weight', name: 'Molecular Weight', icon: Droplets, group: 'PhysChem' },
  { id: 'logp', name: 'LogP', icon: Droplets, group: 'PhysChem' },
  { id: 'lipinski', name: 'Lipinski Rule of 5', icon: Filter, group: 'Filter' },
  { id: 'custom_alerts', name: 'Custom Alerts (PAINS, etc)', icon: Filter, group: 'Filter' },
  { id: 'linker_length', name: 'Linker Length', icon: GitBranch, group: 'Linker' },
  { id: 'linker_ring_count', name: 'Linker Ring Count', icon: GitBranch, group: 'Linker' },
  { id: 'dockstream', name: 'DockStream (Glide)', icon: Target, group: 'Structure-Based' },
  { id: 'rocs', name: 'ROCS Similarity', icon: View, group: 'Structure-Based' },
  { id: 'chemprop', name: 'ChemProp Model', icon: Brain, group: 'QSAR' },
  { id: 'rest_api', name: 'External REST API', icon: Globe, group: 'Custom' },
]

export const mockScoringCatalog = [
  ...mockAvailableScoringComponents,
  { id: 'openeye', name: 'OpenEye (ROCS)', icon: View, group: 'Structure-Based', custom: true, type: 'Commercial Tool' },
  { id: 'internal_tox_model', name: 'Internal Tox Model', icon: Cpu, group: 'QSAR', custom: true, type: 'REST API' },
]

export const defaultLinkerStages = [
  { 
    id: 1, 
    name: 'Stage 1: Linker Filtering', 
    aggregation: 'arithmetic', 
    steps: 100,
    components: [
      { id: 1, details: mockAvailableScoringComponents.find(c => c.id === 'linker_length'), type: 'filter', transform: 'step', params: { high: 20, low: 5 } },
      { id: 2, details: mockAvailableScoringComponents.find(c => c.id === 'custom_alerts'), type: 'filter' },
    ] 
  },
  { 
    id: 2, 
    name: 'Stage 2: Optimization & Docking', 
    aggregation: 'arithmetic', 
    steps: 400,
    components: [
      { id: 1, details: mockAvailableScoringComponents.find(c => c.id === 'dockstream'), type: 'scorer', weight: 0.6, transform: 'sigmoid', params: { high: -10, low: -7 } },
      { id: 2, details: mockAvailableScoringComponents.find(c => c.id === 'qed'), type: 'scorer', weight: 0.2, transform: 'sigmoid', params: { high: 0.8, low: 0.4 } },
      { id: 3, details: mockAvailableScoringComponents.find(c => c.id === 'sa_score'), type: 'scorer', weight: 0.2, transform: 'reverse_sigmoid', params: { high: 4.0, low: 2.0 } },
    ] 
  },
]

export const defaultDeNovoStages = [
  { 
    id: 1, 
    name: 'Stage 1: Basic Properties', 
    aggregation: 'arithmetic', 
    steps: 500,
    components: [
      { id: 1, details: mockAvailableScoringComponents.find(c => c.id === 'lipinski'), type: 'filter' },
      { id: 2, details: mockAvailableScoringComponents.find(c => c.id === 'qed'), type: 'scorer', weight: 0.5, transform: 'sigmoid', params: { high: 0.8, low: 0.4 } },
      { id: 3, details: mockAvailableScoringComponents.find(c => c.id === 'sa_score'), type: 'scorer', weight: 0.5, transform: 'reverse_sigmoid', params: { high: 4.0, low: 2.0 } },
    ] 
  },
]