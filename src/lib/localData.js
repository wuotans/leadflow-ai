// Local data store simulating MongoDB collections
// Replace this with real API calls when your backend is ready

const generateId = () => Math.random().toString(36).substr(2, 9);
const now = () => new Date().toISOString();

// --- Initial seed data ---
const initialLeads = [
  { id: '1', name: 'Maria Fernanda', email: 'maria@clinicabela.com.br', phone: '(11) 98765-4321', source: 'whatsapp', status: 'novo', value: 2500, notes: 'Interessada em pacote estético', created_date: '2026-04-20T10:00:00Z' },
  { id: '2', name: 'João Silva', email: 'joao@imobvida.com.br', phone: '(21) 99876-5432', source: 'landing_page', status: 'contato', value: 15000, notes: 'Procurando imóvel zona sul', created_date: '2026-04-21T09:30:00Z' },
  { id: '3', name: 'Ana Costa', email: 'ana@fitprime.com.br', phone: '(31) 97654-3210', source: 'instagram', status: 'qualificado', value: 800, notes: 'Plano anual academia', created_date: '2026-04-22T14:00:00Z' },
  { id: '4', name: 'Pedro Santos', email: 'pedro@escritoriolegal.com.br', phone: '(11) 96543-2109', source: 'google', status: 'proposta', value: 5000, notes: 'Consultoria jurídica empresarial', created_date: '2026-04-22T16:00:00Z' },
  { id: '5', name: 'Carla Mendes', email: 'carla@restaurantesabor.com.br', phone: '(41) 95432-1098', source: 'indicacao', status: 'fechado', value: 3200, notes: 'Sistema de reservas online', created_date: '2026-04-23T11:00:00Z' },
  { id: '6', name: 'Lucas Oliveira', email: 'lucas@contabildigital.com.br', phone: '(48) 94321-0987', source: 'whatsapp', status: 'novo', value: 1200, notes: 'Abertura de empresa', created_date: '2026-04-24T08:00:00Z' },
  { id: '7', name: 'Fernanda Lima', email: 'fernanda@clinicadental.com.br', phone: '(11) 93210-9876', source: 'landing_page', status: 'contato', value: 4000, notes: 'Tratamento ortodôntico', created_date: '2026-04-24T13:00:00Z' },
  { id: '8', name: 'Ricardo Almeida', email: 'ricardo@techstore.com.br', phone: '(21) 92109-8765', source: 'google', status: 'qualificado', value: 6500, notes: 'Loja online completa', created_date: '2026-04-25T10:00:00Z' },
  { id: '9', name: 'Juliana Martins', email: 'juliana@advogada.com.br', phone: '(11) 91098-7654', source: 'instagram', status: 'novo', value: 3000, notes: 'Direito trabalhista', created_date: '2026-04-25T15:00:00Z' },
  { id: '10', name: 'Bruno Rodrigues', email: 'bruno@academia360.com.br', phone: '(31) 90987-6543', source: 'whatsapp', status: 'perdido', value: 600, notes: 'Achou muito caro', created_date: '2026-04-26T09:00:00Z' },
  { id: '11', name: 'Camila Pereira', email: 'camila@salaodebeleza.com.br', phone: '(41) 89876-5432', source: 'landing_page', status: 'fechado', value: 1800, notes: 'Agendamento online', created_date: '2026-04-27T11:00:00Z' },
  { id: '12', name: 'Thiago Nascimento', email: 'thiago@imobpremium.com.br', phone: '(21) 88765-4321', source: 'indicacao', status: 'proposta', value: 22000, notes: 'Apartamento de alto padrão', created_date: '2026-04-28T14:00:00Z' },
];

const initialClients = [
  { id: 'c1', company_name: 'Clínica Bela Vida', contact_name: 'Dra. Camila Santos', email: 'camila@clinicabela.com.br', phone: '(11) 98765-1234', plan: 'profissional', status: 'ativo', segment: 'clinica', monthly_value: 197, created_date: '2026-01-10T10:00:00Z' },
  { id: 'c2', company_name: 'Imobiliária Viva', contact_name: 'Rafael Mendes', email: 'rafael@imobvida.com.br', phone: '(21) 99876-2345', plan: 'premium', status: 'ativo', segment: 'imobiliaria', monthly_value: 397, created_date: '2026-01-15T10:00:00Z' },
  { id: 'c3', company_name: 'Studio Fitness Pro', contact_name: 'Ana Paula Silva', email: 'ana@studiofitness.com.br', phone: '(31) 97654-3456', plan: 'basico', status: 'ativo', segment: 'academia', monthly_value: 97, created_date: '2026-02-01T10:00:00Z' },
  { id: 'c4', company_name: 'Oliveira Advocacia', contact_name: 'Dr. Carlos Oliveira', email: 'carlos@oliveira.adv.br', phone: '(11) 96543-4567', plan: 'profissional', status: 'ativo', segment: 'advogado', monthly_value: 197, created_date: '2026-02-10T10:00:00Z' },
  { id: 'c5', company_name: 'Restaurante Sabor & Arte', contact_name: 'Mariana Costa', email: 'mariana@saborarte.com.br', phone: '(41) 95432-5678', plan: 'basico', status: 'trial', segment: 'restaurante', monthly_value: 97, created_date: '2026-04-20T10:00:00Z' },
  { id: 'c6', company_name: 'Contabilidade Digital', contact_name: 'Pedro Almeida', email: 'pedro@contdigital.com.br', phone: '(48) 94321-6789', plan: 'premium', status: 'ativo', segment: 'contador', monthly_value: 397, created_date: '2026-03-05T10:00:00Z' },
];

const initialPayments = [
  { id: 'p1', client_id: 'c1', amount: 197, status: 'pago', payment_date: '2026-04-01', method: 'pix', plan: 'profissional', created_date: '2026-04-01T10:00:00Z' },
  { id: 'p2', client_id: 'c2', amount: 397, status: 'pago', payment_date: '2026-04-01', method: 'cartao', plan: 'premium', created_date: '2026-04-01T10:00:00Z' },
  { id: 'p3', client_id: 'c3', amount: 97, status: 'pago', payment_date: '2026-04-05', method: 'boleto', plan: 'basico', created_date: '2026-04-05T10:00:00Z' },
  { id: 'p4', client_id: 'c4', amount: 197, status: 'pago', payment_date: '2026-04-03', method: 'pix', plan: 'profissional', created_date: '2026-04-03T10:00:00Z' },
  { id: 'p5', client_id: 'c5', amount: 97, status: 'pendente', payment_date: '2026-04-15', method: 'pix', plan: 'basico', created_date: '2026-04-15T10:00:00Z' },
  { id: 'p6', client_id: 'c6', amount: 397, status: 'pago', payment_date: '2026-04-02', method: 'cartao', plan: 'premium', created_date: '2026-04-02T10:00:00Z' },
  { id: 'p7', client_id: 'c1', amount: 197, status: 'pago', payment_date: '2026-03-01', method: 'pix', plan: 'profissional', created_date: '2026-03-01T10:00:00Z' },
  { id: 'p8', client_id: 'c2', amount: 397, status: 'pago', payment_date: '2026-03-01', method: 'cartao', plan: 'premium', created_date: '2026-03-01T10:00:00Z' },
];

// --- In-memory store (simulates MongoDB) ---
let leadsStore = [...initialLeads];
let clientsStore = [...initialClients];
let paymentsStore = [...initialPayments];

// --- Lead operations ---
export const LeadDB = {
  list: () => [...leadsStore].sort((a, b) => new Date(b.created_date) - new Date(a.created_date)),
  create: (data) => {
    const record = { ...data, id: generateId(), created_date: now() };
    leadsStore.unshift(record);
    return record;
  },
  update: (id, data) => {
    leadsStore = leadsStore.map(l => l.id === id ? { ...l, ...data } : l);
    return leadsStore.find(l => l.id === id);
  },
  delete: (id) => { leadsStore = leadsStore.filter(l => l.id !== id); },
};

// --- Client operations ---
export const ClientDB = {
  list: () => [...clientsStore].sort((a, b) => new Date(b.created_date) - new Date(a.created_date)),
  create: (data) => {
    const record = { ...data, id: generateId(), created_date: now() };
    clientsStore.unshift(record);
    return record;
  },
  update: (id, data) => {
    clientsStore = clientsStore.map(c => c.id === id ? { ...c, ...data } : c);
    return clientsStore.find(c => c.id === id);
  },
  delete: (id) => { clientsStore = clientsStore.filter(c => c.id !== id); },
};

// --- Payment operations ---
export const PaymentDB = {
  list: () => [...paymentsStore].sort((a, b) => new Date(b.created_date) - new Date(a.created_date)),
  create: (data) => {
    const record = { ...data, id: generateId(), created_date: now() };
    paymentsStore.unshift(record);
    return record;
  },
  update: (id, data) => {
    paymentsStore = paymentsStore.map(p => p.id === id ? { ...p, ...data } : p);
    return paymentsStore.find(p => p.id === id);
  },
  delete: (id) => { paymentsStore = paymentsStore.filter(p => p.id !== id); },
};