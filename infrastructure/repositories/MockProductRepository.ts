import { Product } from '../../domain/entities/Product';
import { ProductRepository } from '../../domain/repositories/ProductRepository';

export class MockProductRepository implements ProductRepository {
  private products: Product[] = [
    {
      id: '1',
      name: 'Café Americano',
      description: 'Café recién tostado con agua caliente.',
      price: 2500,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByrpLsgjFlXt9gC1wOAJlIlxk4zGYEMyjSrymOORRdiWFyej8z7wlpQ8y7chqEwV5GpZwtJg0D0eYiKoSL0y5hvps-GoptRYqSdZpYNdylBkigcXKZnohg0L1iBYVmgFShpDzUypLPnRLceCMqAZLYWieZXisUgNte6l3kr4OqPAO_0103twqctB-4vH1d7oTTo_T-HIorm8gRJNjX53cewQTJl4OQY7F5lPGN8XhH6TMtkvCM3ip9q7q0hLWL9-i8Vc0CiAl9de0',
      category: 'Bebidas'
    },
    {
      id: '2',
      name: 'Empanada de Carne',
      description: 'Empanada frita rellena de carne picada y especias.',
      price: 3000,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDliYrUVldIBDAeQIwZ6q1KLdyoPtAdRk4DgQBODXR58WNIQeh8-VZg7U1vWzvl7As4YR91z8tJBUyex4Fe05-xw9YCwBPyAvpeu_jkeIR0V8_2wkUAz6lmqP31bZ08ZmPpQoPVh-UTrloYeF3Rz1FjS0-SYVlPW0_uj9jEDcZubZLWwA0DrF0h2o2tumBnjfV3J9ac9lFDznOnHj-JaGs5wKNZ9JxMdPvssNZYIhJ94IRdymiQjxui9YDYnTVznCr4Krc7y_YzOgA',
      category: 'Comida'
    },
    {
      id: '3',
      name: 'Jugo de Naranja',
      description: 'Jugo natural de naranja recién exprimido.',
      price: 3500,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeIf1OdypClOSC6CdFps3RU1YCZ8z0xeP90aWSWsy7C-IXHHO1V_xVMNQvPyDRzWizAwGjFzXMs2I8ZuruwmyJSz_il-C345Omk_pYT3TWa_ilDi1dkIINQh11eIry942Olja8jaRsNKIlyCgqwzdU7xMpebZajvI5rVvaL2hr8tLhZXZkarxvpGArfYSkd5ZcgmOS1T0elJcfrClKJNIsKkUmCAiJxgFWAPq5qnFkL4EYvmxWKV648EE8MAIAdQQx_TeD4MVa2pA',
      category: 'Bebidas'
    },
    {
      id: '4',
      name: 'Sándwich de Jamón',
      description: 'Sándwich gourmet con jamón de alta calidad.',
      price: 5000,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeTL_EHQIGjB1XfIEHvKQd4lSW09fl1Wh8L-Lk7_ufKVmbxq2RDZaqTR10kTLXO94Eupoz4JrU3CegOyH2mhc-66nSsGrEWbqq0Hft-RYiYnf5xxJhb4De5J5mF6XtpLfrNZn2VBcqQZQcW3LvQlsTu6E-LzwPCsOhJ9BGmMDiOgxDp8FfRi8hAXqjJvyS45YCDLryGElUryFpDvaw6v5kXpLduOBPxhPfIKrObWSJtK6QyzyOfu9CriDeGjGqcYY0_kd4QTFSEIc',
      category: 'Comida'
    }
  ];

  async getAll(): Promise<Product[]> {
    return this.products;
  }

  async getById(id: string): Promise<Product | null> {
    return this.products.find(p => p.id === id) || null;
  }
}
