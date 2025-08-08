import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SignInCard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock credentials for authentication
  const mockCredentials = {
    username: 'john.doe@email.com',
    password: 'CoopBank123!'
  };

  const authenticatedFeatures = [
    "Account balance and transactions",
    "Loan application status",
    "Personalized financial advice",
    "Transaction history analysis",
    "Account management assistance"
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.username?.trim()) {
      newErrors.username = 'Username or email is required';
    }
    
    if (!formData?.password?.trim()) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSignIn = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (formData?.username === mockCredentials?.username && 
          formData?.password === mockCredentials?.password) {
        // Store authentication state
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', 'John Doe');
        localStorage.setItem('userEmail', formData?.username);
        
        if (formData?.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        navigate('/chat-interface');
      } else {
        setErrors({
          general: `Invalid credentials. Use: ${mockCredentials?.username} / ${mockCredentials?.password}`
        });
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleBiometricAuth = () => {
    // Simulate biometric authentication
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userName', 'John Doe');
      localStorage.setItem('userEmail', 'john.doe@email.com');
      navigate('/chat-interface');
    }, 2000);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-subtle">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Shield" size={32} color="var(--color-primary)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Sign In for Personal Banking</h3>
        <p className="text-muted-foreground">
          Access your account information and personalized services
        </p>
      </div>
      {/* Authentication Features */}
      <div className="space-y-3 mb-6">
        <h4 className="font-medium text-foreground text-sm">Additional features when signed in:</h4>
        {authenticatedFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Lock" size={12} color="var(--color-primary)" />
            </div>
            <span className="text-sm text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>
      {/* Sign In Form */}
      <form onSubmit={handleSignIn} className="space-y-4">
        {errors?.general && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={16} color="var(--color-destructive)" className="mt-0.5 flex-shrink-0" />
              <p className="text-sm text-destructive">{errors?.general}</p>
            </div>
          </div>
        )}

        <Input
          label="Username or Email"
          type="email"
          name="username"
          placeholder="Enter your username or email"
          value={formData?.username}
          onChange={handleInputChange}
          error={errors?.username}
          required
        />

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-smooth"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={16} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember me"
            checked={formData?.rememberMe}
            onChange={handleInputChange}
            name="rememberMe"
          />
          <button
            type="button"
            className="text-sm text-primary hover:text-primary/80 transition-smooth"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isLoading}
          iconName="LogIn"
          iconPosition="left"
          iconSize={16}
        >
          Sign In
        </Button>
      </form>
      {/* Biometric Authentication */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-center mb-4">
          <p className="text-sm text-muted-foreground">Or use biometric authentication</p>
        </div>
        <Button
          variant="outline"
          fullWidth
          onClick={handleBiometricAuth}
          loading={isLoading}
          iconName="Fingerprint"
          iconPosition="left"
          iconSize={16}
        >
          Use Biometric Sign In
        </Button>
      </div>
      {/* Security Information */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={12} />
          <span>Protected by 256-bit SSL encryption</span>
        </div>
      </div>
    </div>
  );
};

export default SignInCard;