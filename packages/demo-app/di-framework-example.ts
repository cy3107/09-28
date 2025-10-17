// DI框架核心实现示例

// 1. 装饰器定义
function Injectable(config?: { scope?: 'singleton' | 'transient' | 'scoped' }) {
  return function(target: any) {
    // 将类标记为可注入
    Reflect.defineMetadata('injectable', true, target);
    Reflect.defineMetadata('scope', config?.scope || 'singleton', target);
  };
}

function Inject(token?: string) {
  return function(target: any, propertyKey: string | symbol | undefined, parameterIndex: number) {
    // 记录需要注入的参数信息
    const existingTokens = Reflect.getMetadata('inject-tokens', target) || [];
    existingTokens[parameterIndex] = token;
    Reflect.defineMetadata('inject-tokens', existingTokens, target);
  };
}

// 2. 提供者接口
interface Provider<T = any> {
  token: string | Function;
  useClass?: Function;
  useFactory?: (...deps: any[]) => T;
  useValue?: T;
  scope?: 'singleton' | 'transient' | 'scoped';
}

// 3. DI容器核心类
class DIContainer {
  private providers = new Map<string | Function, Provider>();
  private instances = new Map<string | Function, any>();
  private creating = new Set<string | Function>(); // 检测循环依赖

  // 注册提供者
  register<T>(provider: Provider<T>): void {
    this.providers.set(provider.token, provider);
  }

  // 解析依赖
  resolve<T>(token: string | Function): T {
    const provider = this.providers.get(token);
    if (!provider) {
      throw new Error(`No provider found for ${String(token)}`);
    }

    // 检测循环依赖
    if (this.creating.has(token)) {
      throw new Error(`Circular dependency detected for ${String(token)}`);
    }

    // 单例模式检查
    if (provider.scope === 'singleton' && this.instances.has(token)) {
      return this.instances.get(token);
    }

    this.creating.add(token);

    let instance: T;

    try {
      if (provider.useValue !== undefined) {
        // 使用预定义值
        instance = provider.useValue;
      } else if (provider.useFactory) {
        // 使用工厂函数
        const dependencies = this.resolveDependencies(provider.useFactory);
        instance = provider.useFactory(...dependencies);
      } else if (provider.useClass) {
        // 使用类构造函数
        instance = this.createInstance(provider.useClass as any);
      } else {
        // 默认使用token作为类
        instance = this.createInstance(token as any);
      }

      // 缓存单例实例
      if (provider.scope === 'singleton') {
        this.instances.set(token, instance);
      }

      return instance;
    } finally {
      this.creating.delete(token);
    }
  }

  // 创建类实例
  private createInstance<T>(constructor: new (...args: any[]) => T): T {
    // 检查类是否被标记为可注入
    const isInjectable = Reflect.getMetadata('injectable', constructor);
    if (!isInjectable) {
      throw new Error(`${constructor.name} is not marked as Injectable`);
    }

    // 获取构造函数参数类型
    const paramTypes = Reflect.getMetadata('design:paramtypes', constructor) || [];
    
    // 获取注入令牌
    const injectTokens = Reflect.getMetadata('inject-tokens', constructor) || [];

    // 解析依赖
    const dependencies = paramTypes.map((type: any, index: number) => {
      const token = injectTokens[index] || type;
      return this.resolve(token);
    });

    return new constructor(...dependencies);
  }

  // 解析工厂函数依赖
  private resolveDependencies(factory: Function): any[] {
    const paramTypes = Reflect.getMetadata('design:paramtypes', factory) || [];
    return paramTypes.map((type: any) => this.resolve(type));
  }

  // 自动扫描和注册
  scanAndRegister(classes: Function[]): void {
    for (const cls of classes) {
      const isInjectable = Reflect.getMetadata('injectable', cls);
      if (isInjectable) {
        const scope = Reflect.getMetadata('scope', cls) || 'singleton';
        this.register({
          token: cls,
          useClass: cls,
          scope: scope as any
        });
      }
    }
  }
}

// 4. 使用示例

// 定义接口
interface ILogger {
  log(message: string): void;
}

interface IDatabase {
  query(sql: string): any;
}

// 实现类
@Injectable()
class ConsoleLogger implements ILogger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

@Injectable()
class MySQLDatabase implements IDatabase {
  query(sql: string): any {
    return `Executing SQL: ${sql}`;
  }
}

// 业务服务
@Injectable()
class UserService {
  constructor(
    private database: MySQLDatabase,
    private logger: ConsoleLogger
  ) {}

  createUser(name: string): void {
    this.logger.log(`Creating user: ${name}`);
    const result = this.database.query(`INSERT INTO users (name) VALUES ('${name}')`);
    this.logger.log(`User created: ${result}`);
  }
}

@Injectable()
class UserController {
  constructor(private userService: UserService) {}

  register(name: string): string {
    this.userService.createUser(name);
    return `User ${name} registered successfully`;
  }
}

// 5. 容器使用
const container = new DIContainer();

// 自动扫描注册
container.scanAndRegister([
  ConsoleLogger,
  MySQLDatabase,
  UserService,
  UserController
]);

// 手动注册（可选）
container.register({
  token: 'API_KEY',
  useValue: 'your-api-key-here'
});

container.register({
  token: 'DatabaseConfig',
  useFactory: () => ({
    host: 'localhost',
    port: 3306,
    database: 'myapp'
  })
});

// 解析和使用
try {
  const userController = container.resolve(UserController);
  const result = userController.register('John Doe');
  console.log(result);
} catch (error) {
  console.error('DI Error:', error.message);
}

// 6. 高级特性：作用域管理
class ScopeManager {
  private scoped = new Map<string, Map<any, any>>();

  createScope(scopeId: string): void {
    this.scoped.set(scopeId, new Map());
  }

  destroyScope(scopeId: string): void {
    const scope = this.scoped.get(scopeId);
    if (scope) {
      // 清理作用域内的实例
      for (const [token, instance] of scope.entries()) {
        if (typeof instance.dispose === 'function') {
          instance.dispose();
        }
      }
      this.scoped.delete(scopeId);
    }
  }

  getScopedInstance<T>(scopeId: string, token: any, factory: () => T): T {
    const scope = this.scoped.get(scopeId);
    if (!scope) {
      throw new Error(`Scope ${scopeId} not found`);
    }

    if (scope.has(token)) {
      return scope.get(token);
    }

    const instance = factory();
    scope.set(token, instance);
    return instance;
  }
}

export { DIContainer, Injectable, Inject, Provider, ScopeManager };