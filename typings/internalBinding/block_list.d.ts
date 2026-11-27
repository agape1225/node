declare namespace InternalBlockListBinding {
  class SocketAddress {
    constructor(address: string, port: number, family: number, flowlabel: number);
    detail<T extends object>(target: T): T & {
      address: string;
      port: number;
      family: number;
      flowlabel: number;
    };
    legacyDetail(): { address: string; family: 'IPv4' | 'IPv6'; port: number };
    flowlabel(): number;
  }

  class BlockList {
    constructor();
    addAddress(address: SocketAddress): boolean;
    addAddresses(addresses: readonly SocketAddress[]): boolean;
    addRange(start: SocketAddress, end: SocketAddress): boolean;
    addSubnet(network: SocketAddress, prefix: number): boolean;
    removeAddress(address: SocketAddress): void;
    removeRange(start: SocketAddress, end: SocketAddress): void;
    removeSubnet(network: SocketAddress, prefix: number): void;
    check(address: SocketAddress): boolean;
    checkString(address: string, family: number): boolean;
    getRules(): string[];
    getSize(): number;
    clear(): void;
  }
}

export interface BlockListBinding {
  SocketAddress: typeof InternalBlockListBinding.SocketAddress;
  BlockList: typeof InternalBlockListBinding.BlockList;
  AF_INET: number;
  AF_INET6: number;
}
