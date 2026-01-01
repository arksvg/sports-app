import React from 'react';
import { Card, Row, Col, Typography, List, Divider, Statistic, Button } from 'antd';
import {
  BankOutlined,
  RocketOutlined,
  AimOutlined,
  CheckCircleFilled,
  TeamOutlined,
  TrophyOutlined,
  ReadOutlined,
  SafetyCertificateOutlined,
  GlobalOutlined,
  ExperimentOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import Counter from '../components/StatsCounter';

const { Title, Paragraph, Text } = Typography;

const Home = () => {
  const goals = [
    'Achieve academic excellence in all disciplines.',
    'Promote holistic development of students.',
    'Foster a culture of research and innovation.',
    'Engage with the community for social welfare.',
    'Build state-of-the-art infrastructure.'
  ];

  const features = [
    {
      icon: <SafetyCertificateOutlined style={{ fontSize: 32, color: '#1677ff' }} />,
      title: 'Certified Excellence',
      desc: 'Accredited by top educational bodies with \'A+\' grade for maintaining high standards.'
    },
    {
      icon: <TeamOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
      title: 'Expert Faculty',
      desc: 'Learn from industry veterans and PhD scholars dedicated to mentorship.'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 32, color: '#722ed1' }} />,
      title: 'Global Opportunities',
      desc: 'Exchange programs and placements with Fortune 500 companies worldwide.'
    },
    {
      icon: <ExperimentOutlined style={{ fontSize: 32, color: '#fa8c16' }} />,
      title: 'Modern Labs',
      desc: 'Cutting-edge laboratories for Physics, Chemistry, and Computer Science.'
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 32, color: '#eb2f96' }} />,
      title: 'Sports & Arts',
      desc: 'Award-winning sports teams and cultural clubs to nurture every talent.'
    },
    {
      icon: <ReadOutlined style={{ fontSize: 32, color: '#13c2c2' }} />,
      title: 'Huge Library',
      desc: 'Access to over 50,000 books, journals, and digital resources.'
    }
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="hero-section" 
        style={{ 
          position: 'relative', 
          overflow: 'hidden', 
          background: 'linear-gradient(135deg, #001529 0%, #00474f 100%)',
          padding: '120px 20px',
          color: 'white'
        }}
      >
         <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage: 'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=2000")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0
         }} />
         
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <BankOutlined style={{ fontSize: 64, color: '#40a9ff', marginBottom: 20 }} />
          </motion.div>
          <Title level={1} style={{ color: 'white', fontSize: '4rem', margin: 0, letterSpacing: '-1px' }}>
            XYZ College
          </Title>
          <Text style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.85)', display: 'block', marginBottom: 30 }}>
            Shaping Futures at ABC Location
          </Text>
          <Button type="primary" size="large" shape="round" icon={<RocketOutlined />} style={{ height: 50, padding: '0 40px', fontSize: '1.1rem' }}>
            Explore Programs
          </Button>
        </motion.div>
      </div>

      {/* Stats Section */}
      {/* Stats Section */}
      <div style={{ background: 'var(--card-bg)', padding: '60px 20px', marginTop: '-50px', position: 'relative', zIndex: 10, borderRadius: '40px 40px 0 0', transition: 'background 0.3s ease' }}>
         <div className="section-container">
            <Row gutter={[32, 32]} justify="center">
              <Col xs={12} md={6}>
                 <Counter value={50} label="Years of Excellence" />
              </Col>
              <Col xs={12} md={6}>
                 <Counter value={12000} label="Students Enrolled" />
              </Col>
              <Col xs={12} md={6}>
                 <Counter value={300} label="Faculty Members" />
              </Col>
              <Col xs={12} md={6}>
                 <Counter value={100} suffix="%" label="Placement Rate" />
              </Col>
            </Row>
         </div>
      </div>

      {/* About Section */}
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <Title level={2} className="section-title">
            <BankOutlined style={{ marginRight: 10 }} /> About Us
          </Title>
          <Card className="info-card" bordered={false} style={{ textAlign: 'center', padding: '20px' }}>
            <Paragraph style={{ fontSize: '1.2rem', lineHeight: '2' }}>
              XYZ College, established in ABC Location, is a premier institution dedicated to
              providing quality education. With a strong legacy of excellence, we focus on
              nurturing talent and shaping responsible citizens. Our campus offers a vibrant
              academic environment supported by modern infrastructure and innovative teaching
              practices that inspire creativity and lifelong learning.
            </Paragraph>
          </Card>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <div style={{ background: 'var(--bg-color)', padding: '80px 0', transition: 'background 0.3s ease' }}>
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <Title level={2} className="section-title">Why Choose XYZ College?</Title>
            <Row gutter={[32, 32]}>
              {features.map((feature, index) => (
                <Col xs={24} md={8} key={index}>
                  <motion.div variants={fadeIn} whileHover={{ y: -10 }}>
                    <Card className="info-card" bordered={false} style={{ height: '100%', textAlign: 'center' }}>
                      <div style={{ marginBottom: 20 }}>{feature.icon}</div>
                      <Title level={4}>{feature.title}</Title>
                      <Paragraph type="secondary">{feature.desc}</Paragraph>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="section-container">
        <Row gutter={[48, 48]} align="stretch">
          <Col xs={24} md={12} style={{ display: 'flex' }}>
             <Card
              className="info-card"
              bordered={false}
              style={{ background: 'linear-gradient(135deg, #1677ff 0%, #0050b3 100%)', color: 'white', flex: 1 }}
              bodyStyle={{ padding: 40 }}
            >
              <AimOutlined style={{ fontSize: 48, color: 'rgba(255,255,255,0.8)', marginBottom: 20 }} />
              <Title level={2} style={{ color: 'white' }}>Vision</Title>
              <Paragraph style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>
                To be a globally recognized center of excellence in education by fostering
                innovation, integrity, and social responsibility while empowering students
                to achieve their highest potential.
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} md={12} style={{ display: 'flex' }}>
             <Card
              className="info-card"
              bordered={false}
              style={{ background: 'linear-gradient(135deg, #52c41a 0%, #237804 100%)', color: 'white', flex: 1 }}
              bodyStyle={{ padding: 40 }}
            >
              <RocketOutlined style={{ fontSize: 48, color: 'rgba(255,255,255,0.8)', marginBottom: 20 }} />
              <Title level={2} style={{ color: 'white' }}>Mission</Title>
              <Paragraph style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>
                To provide a dynamic and inclusive learning environment that equips students
                with knowledge, professional skills, and ethical values, ensuring holistic
                development and continuous improvement.
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </div>


      {/* Goals Section */}
      <div style={{ background: 'var(--card-bg)', paddingBottom: 60, transition: 'background 0.3s ease' }}>
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Title level={2} className="section-title">
              <AimOutlined style={{ color: '#eb2f96' }} /> Our Goals
            </Title>
            <Card className="info-card" bordered={false} style={{ border: '1px solid #f0f0f0' }}>
              <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={goals}
                renderItem={(item) => (
                  <List.Item>
                    <Card type="inner" hoverable style={{ borderLeft: '4px solid #1677ff' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                           <CheckCircleFilled style={{ color: '#52c41a', fontSize: 24, marginRight: 16 }} />
                           <Text strong style={{ fontSize: '1.1rem' }}>{item}</Text>
                        </div>
                    </Card>
                  </List.Item>
                )}
              />
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
