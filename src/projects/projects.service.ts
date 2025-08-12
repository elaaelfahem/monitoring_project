import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { User } from '../user/entities/user.entity';
import { Client } from '../clients/entities/client.entity';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(dto: CreateProjectDto): Promise<Project> {
    const manager = await this.userRepository.findOne({ where: { id: dto.projectManagerId } });
    if (!manager) throw new NotFoundException('Project manager not found');

    const client = await this.clientRepository.findOne({ where: { id: dto.clientId } });
    if (!client) throw new NotFoundException('Client not found');

    const project = this.projectRepository.create({
      name: dto.name,
      description: dto.description,
      deadline: dto.deadline,
      status: dto.status,
      projectManager: manager,
      client,
      members: [manager], // start with manager as member
    });

    return await this.projectRepository.save(project);
  }

  async findAll(): Promise<Project[]> {
    return await this.projectRepository.find({ relations: ['members', 'projectManager', 'client', 'tasks'] });
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['members', 'projectManager', 'client', 'tasks'],
    });
    if (!project) throw new NotFoundException(`Project with ID ${id} not found`);
    return project;
  }

  async update(id: string, dto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);

    if (dto.projectManagerId) {
      const manager = await this.userRepository.findOne({ where: { id: dto.projectManagerId } });
      if (!manager) throw new NotFoundException('Project manager not found');
      project.projectManager = manager;
    }

    if (dto.clientId) {
      const client = await this.clientRepository.findOne({ where: { id: dto.clientId } });
      if (!client) throw new NotFoundException('Client not found');
      project.client = client;
    }

    Object.assign(project, dto);
    return await this.projectRepository.save(project);
  }

  async remove(id: string): Promise<void> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
  }
}
