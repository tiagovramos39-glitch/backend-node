import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('senai', 'root', 'alunolab', { host: 'localhost', dialect: 'mysql' })