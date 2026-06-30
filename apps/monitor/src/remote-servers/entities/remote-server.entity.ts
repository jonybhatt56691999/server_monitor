import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum RemoteSeverStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  UNKNOWN = 'unkown',
}

@Entity()
export class RemoteServer {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  ownerId!: string;

  @Column({ type: 'simple-json' })
  config!: Record<string, any>;

  @Column()
  status!: RemoteSeverStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updateAt?: Date;
}
