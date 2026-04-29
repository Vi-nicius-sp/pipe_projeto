import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MediaPipe } from '../pipe/media-pipe';

@Component({
  standalone: true,
  selector: 'app-pipe-projeto',
  imports: [CommonModule, MediaPipe],
  templateUrl: './pipe-projeto.html',
  styleUrl: './pipe-projeto.css',
})
export class PipeProjeto {

  titulo: string = 'Formulario de Cadastro';
obj: any = {
  nome: 'Vinicius',
  idade: 18,
  estado: 'São Paulo',
  cidade: 'Diadema',
  sexo: 'Masculino',
  profissao: 'Jovem Aprendiz de Ocupações administrativas',
  salario: 750.00,
  area_sonhos: 'Back-end | Dados | Segurança da Informação',
};

faculdade: any = {
  nome: 'Fatec São Caetano do Sul Antonio Russo',
  curso1: 'Análise e Desenvolvimento de Sistemas',  
  curso2: 'Gestão Empresarial',
  curso3:'Comercio Exterior',
  curso4:'Análise e Desenvolvimento de Sistemas  Articulação Médio Superior (AMS)',
  curso5:'Segurança da Informação',
  curso6:'Jogos Digitais',
}

// VETOR DE OBJETOS
alunos: any[] = [
  { 'nome': 'Kleber', 'nota': 8, 'nota2': 9 },
  { 'nome': 'Roger', 'nota': 5, 'nota2': 8 },
  { 'nome': 'Marillia', 'nota': 7, 'nota2': 2},
  { 'nome': 'Joanna', 'nota': 10, 'nota2': 0}

];

empregado: any[] = [
  {'nome': "vinicius", 'm1': 750.00, 'm2': 800.00, 'm3': 850.00, 'm4': 900.00, 'm5': 950.00, 'm6': 1000.00 },
  {'nome': "Maria", 'm1': 1500.00, 'm2': 1600.00, 'm3': 1700.00, 'm4': 1800.00, 'm5': 1900.00, 'm6': 2000.00 },
  {'nome': "Miquito", 'm1': 2500.00, 'm2': 2600.00, 'm3': 2700.00, 'm4': 2800.00, 'm5': 2900.00, 'm6': 3000.00 },
  {'nome': "Ana", 'm1': 3500.00, 'm2': 3600.00, 'm3': 3700.00, 'm4': 3800.00, 'm5': 3900.00, 'm6': 4000.00 },
];
}