-- Script de seed com dados de exemplo
-- NOTA: Este script deve ser executado manualmente após criar um usuário
-- Os user_id devem ser substituídos pelo ID real do usuário de teste

-- Exemplo de uso:
-- 1. Crie um usuário no Supabase Auth
-- 2. Copie o user_id do usuário
-- 3. Substitua 'SEU_USER_ID_AQUI' pelo ID real
-- 4. Execute este script

-- Despesas de exemplo para a base "Perigara"
INSERT INTO expenses (user_id, base, date, category_code, description, amount) VALUES
-- Substitua 'SEU_USER_ID_AQUI' pelo ID real do usuário
('SEU_USER_ID_AQUI', 'Perigara', '2024-01-15', 'COD', 'Combustível para veículo', 250.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-01-16', 'COD', 'Manutenção preventiva', 450.50),
('SEU_USER_ID_AQUI', 'Perigara', '2024-01-18', 'COD', 'Material de escritório', 120.75),
('SEU_USER_ID_AQUI', 'Perigara', '2024-01-20', 'COD', 'Alimentação da equipe', 380.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-01-22', 'COD', 'Hospedagem', 650.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-02-01', 'COD', 'Combustível', 280.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-02-05', 'COD', 'Equipamentos de campo', 1200.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-02-10', 'COD', 'Material de limpeza', 95.50),
('SEU_USER_ID_AQUI', 'Perigara', '2024-02-15', 'COD', 'Alimentação', 420.00),
('SEU_USER_ID_AQUI', 'Perigara', '2024-02-20', 'COD', 'Manutenção', 320.00);

